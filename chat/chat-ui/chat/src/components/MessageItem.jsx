// src/components/MessageItem.jsx
import React from "react";

const colors = [
  "#2196F3",
  "#32c787",
  "#00BCD4",
  "#ff5652",
  "#ffc107",
  "#ff85af",
  "#FF9800",
  "#39bbb0",
];

function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = 31 * hash + name.charCodeAt(i);
  const index = Math.abs(hash % colors.length);
  return colors[index];
}

const MessageItem = ({ message }) => {
  if (message.type === "JOIN" || message.type === "LEAVE") {
    return (
      <li className="event-message">
        <p>
          {message.sender} {message.type === "JOIN" ? "joined!" : "left!"}
        </p>
      </li>
    );
  }

  return (
    <li className="chat-message">
      <i style={{ backgroundColor: getAvatarColor(message.sender) }}>
        {message.sender[0]}
      </i>
      <span>{message.sender}</span>
      <p>{message.content}</p>
    </li>
  );
};

export default MessageItem;
