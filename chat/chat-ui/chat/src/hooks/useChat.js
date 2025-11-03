// src/hooks/useChat.js
import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { over } from "stompjs";

export default function useChat(username) {
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const stompClientRef = useRef(null);

  useEffect(() => {
    if (!username) return;

    const socket = new SockJS("http://localhost:8080/ws");
    const stompClient = over(socket);
    stompClientRef.current = stompClient;

    stompClient.connect(
      {},
      () => {
        setConnected(true);
        stompClient.subscribe("/topic/public", onMessageReceived);

        stompClient.send(
          "/app/chat.addUser",
          {},
          JSON.stringify({ sender: username, type: "JOIN" })
        );
      },
      onError
    );

    return () => {
      stompClient.disconnect(() => {
        setConnected(false);
      });
    };
  }, [username]);

  const onError = (err) => {
    console.error("WebSocket error:", err);
  };

  const onMessageReceived = (payload) => {
    const message = JSON.parse(payload.body);
    setMessages((prev) => [...prev, message]);
  };

  const sendMessage = (text) => {
    if (!text.trim() || !stompClientRef.current) return;
    const msg = { sender: username, content: text, type: "CHAT" };
    stompClientRef.current.send(
      "/app/chat.sendMessage",
      {},
      JSON.stringify(msg)
    );
  };

  return { connected, messages, sendMessage };
}
