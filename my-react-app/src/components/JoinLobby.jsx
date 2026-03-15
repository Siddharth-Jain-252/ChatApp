import React, { useState } from "react";

export default function JoinLobby({ onJoin }) {
  const [username, setUsername] = useState("");
  const [lobbyId, setLobbyId]   = useState("");
  const [error, setError]       = useState("");

  const handleJoin = () => {
    if (!username.trim()) return setError("Please enter a username.");
    if (!lobbyId.trim())  return setError("Please enter a lobby ID.");
    setError("");
    onJoin({ username: username.trim(), lobbyId: lobbyId.trim() });
  };

  const handleKey = (e) => { if (e.key === "Enter") handleJoin(); };

  const inputStyle = {
    background: "rgb(22, 33, 46)",
    border: "1px solid rgba(0,200,150,0.15)",
    borderRadius: "0.75rem",
    padding: "0.75rem 1rem",
    fontSize: "0.875rem",
    color: "rgb(224, 247, 242)",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
      style={{ background: "rgb(15, 23, 32)" }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(0,200,150,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,150,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
        }}
      />

      {/* Glow orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "20%", left: "50%", transform: "translateX(-50%)",
          width: 500, height: 300,
          background: "radial-gradient(ellipse, rgba(0,200,150,0.07) 0%, transparent 70%)",
        }}
      />

      <div
        className="animate-card-in relative w-full max-w-sm rounded-3xl p-10"
        style={{
          background: "rgb(18, 27, 38)",
          border: "1px solid rgba(0,200,150,0.18)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 24px rgba(0,200,150,0.1)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-1">
          <span style={{ color: "rgb(0,200,150)", fontSize: "1.75rem", lineHeight: 1 }}>◈</span>
          <h1
            className="text-2xl font-bold tracking-wider"
            style={{ color: "rgb(100, 255, 218)", fontFamily: "monospace" }}
          >
            NexChat
          </h1>
        </div>
        <p className="text-[13px] mb-8" style={{ color: "rgba(0,200,150,0.5)" }}>
          Real-time lobby messaging
        </p>

        <div className="flex flex-col gap-5">
          {/* Username */}
          <div className="flex flex-col gap-1.5">
            <label
              className="text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: "rgba(0,200,150,0.5)" }}
            >
              Username
            </label>
            <input
              style={inputStyle}
              type="text"
              placeholder="e.g. alice"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={handleKey}
              onFocus={(e) => (e.target.style.borderColor = "rgba(0,200,150,0.45)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(0,200,150,0.15)")}
              maxLength={32}
              autoFocus
            />
          </div>

          {/* Lobby ID */}
          <div className="flex flex-col gap-1.5">
            <label
              className="text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: "rgba(0,200,150,0.5)" }}
            >
              Lobby ID
            </label>
            <input
              style={inputStyle}
              type="text"
              placeholder="e.g. lobby-42"
              value={lobbyId}
              onChange={(e) => setLobbyId(e.target.value)}
              onKeyDown={handleKey}
              onFocus={(e) => (e.target.style.borderColor = "rgba(0,200,150,0.45)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(0,200,150,0.15)")}
              maxLength={64}
            />
          </div>

          {error && (
            <p
              className="text-xs rounded-lg px-3 py-2"
              style={{
                color: "rgb(252,165,165)",
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
              }}
            >
              {error}
            </p>
          )}

          <button
            onClick={handleJoin}
            className="flex items-center justify-center gap-2 mt-1 rounded-xl py-3.5 font-bold text-sm transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, rgb(0,121,107), rgb(0,200,150))",
              color: "rgb(15, 23, 32)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,200,150,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Join Lobby
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}