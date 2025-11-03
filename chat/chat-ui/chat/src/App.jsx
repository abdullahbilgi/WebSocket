// src/App.jsx
import React, { useState } from "react";
import UsernamePage from "./components/UsernamePage";
import ChatPage from "./components/ChatPage";
import useChat from "./hooks/useChat";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const { connected, messages, sendMessage } = useChat(username);

  return (
    <div className="App">
      {!connected ? (
        <UsernamePage onSubmit={setUsername} />
      ) : (
        <ChatPage
          //username={username}
          messages={messages}
          sendMessage={sendMessage}
        />
      )}
    </div>
  );
}

export default App;
