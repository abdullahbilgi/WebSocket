// src/components/MessageList.jsx
import React from "react";
import MessageItem from "./MessageItem";

const MessageList = ({ messages }) => {
  return (
    <ul id="messageArea">
      {messages.map((msg, i) => (
        <MessageItem key={i} message={msg} />
      ))}
    </ul>
  );
};

export default MessageList;
