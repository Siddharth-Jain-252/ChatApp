import React, { useState, useCallback } from "react";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import JoinLobby from "../components/JoinLobby";
import Header from "../components/ChatHeader";
import { useWebSocket } from "../hooks/useWebSocket";
import { MESSAGE_TYPES } from "../constants";

export default function App() {
  const [username, setUsername] = useState("");
  const [lobbyId, setLobbyId] = useState("");
  const [joined, setJoined] = useState(false);
  const [messages, setMessages] = useState([]);

  const onMessage = useCallback((msg) => {
    setMessages((prev) => [...prev, { ...msg, id: Date.now() + Math.random(), timestamp: Date.now() }]);
  }, []);

  const { connected, sendMessage, connect, disconnect } = useWebSocket(onMessage);

  const handleJoin = ({ username: uname, lobbyId: lid }) => {
    setUsername(uname);
    setLobbyId(lid);
    connect(uname, lid);
    setJoined(true);
  };

  const handleLeave = () => {
    disconnect();
    setJoined(false);
    setMessages([]);
    setUsername("");
    setLobbyId("");
  };

  const handleSend = (text) => {
    if (!text.trim()) return;
    sendMessage(
      {
        sender: username,
        content: text,
        type: MESSAGE_TYPES.CHAT,
        lobbyId,
      },
      lobbyId
    );
  };

  if (!joined) {
    return <JoinLobby onJoin={handleJoin} />;
  }

  return (
    <div
      className="flex flex-col h-screen max-w-5xl mx-auto border-x"
      style={{
        background: "rgb(15, 23, 32)",
        borderColor: "rgba(0,200,150,0.08)",
      }}
    >
      <Header
        username={username}
        lobbyId={lobbyId}
        connected={connected}
        onLeave={handleLeave}
      />
      <ChatWindow messages={messages} currentUser={username} />
      <ChatInput onSend={handleSend} disabled={!connected} />
    </div>
  );
}