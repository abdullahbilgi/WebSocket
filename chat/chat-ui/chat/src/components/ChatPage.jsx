// src/components/ChatPage.jsx
import React, { useRef, useState, useEffect } from "react";
import MessageList from "./MessageList";

const ChatPage = ({ messages, sendMessage }) => {
  const [message, setMessage] = useState("");
  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(message);
    setMessage("");
  };

  return (
    <div id="chat-page">
      <div className="chat-container">
        <div className="chat-header">
          <h2>Spring WebSocket Chat </h2>
        </div>
        <MessageList messages={messages} />
        <div ref={messageEndRef}></div>

        <form id="messageForm" onSubmit={handleSubmit}>
          <div className="form-group">
            <div className="input-group clearfix">
              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="form-control"
              />
              <button type="submit" className="primary">
                Send
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;
