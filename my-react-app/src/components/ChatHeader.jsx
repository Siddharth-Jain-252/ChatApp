import React from "react";

export default function ChatHeader({ username, lobbyId, connected, onLeave }) {
  return (
    <header className="chat-header">
      <div className="header-left">
        <div className="logo-mark">
          <span className="logo-icon">◈</span>
          <span className="logo-text">NexChat</span>
        </div>
        <div className="lobby-badge">
          <span className="lobby-label">Lobby</span>
          <span className="lobby-id">{lobbyId}</span>
        </div>
      </div>

      <div className="header-right">
        <div className={`connection-indicator ${connected ? "online" : "offline"}`}>
          <span className="dot" />
          <span className="status-text">{connected ? "Connected" : "Disconnected"}</span>
        </div>
        <div className="user-chip">
          <span className="user-avatar">{username.charAt(0).toUpperCase()}</span>
          <span className="user-name">{username}</span>
        </div>
        <button className="leave-btn" onClick={onLeave} title="Leave lobby">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Leave</span>
        </button>
      </div>
    </header>
  );
}