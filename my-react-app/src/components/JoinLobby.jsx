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

  return (
    <div className="min-h-screen flex items-center justify-center bg-night relative overflow-hidden px-4">
      {/* grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(0,200,150,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,150,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
        }}
      />

      <div className="animate-card-in relative w-full max-w-sm bg-night-2 border border-teal/[0.18] rounded-3xl p-10 shadow-[0_32px_80px_rgba(0,0,0,0.5),0_0_24px_rgba(0,200,150,0.12)]">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-teal text-3xl leading-none">◈</span>
          <h1 className="font-mono-custom text-2xl font-bold tracking-wider text-teal-light">NexChat</h1>
        </div>
        <p className="text-[13px] text-teal/50 mb-8">Real-time lobby messaging</p>

        <div className="flex flex-col gap-5">
          {/* Username */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-widest text-teal/50">Username</label>
            <input
              className="bg-night-3 border border-teal/15 rounded-xl px-4 py-3 text-sm text-teal-pale placeholder:text-teal/30 outline-none focus:border-teal/45 focus:ring-2 focus:ring-teal/[0.08] transition-all"
              type="text"
              placeholder="e.g. alice"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={handleKey}
              maxLength={32}
              autoFocus
            />
          </div>

          {/* Lobby ID */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-widest text-teal/50">Lobby ID</label>
            <input
              className="bg-night-3 border border-teal/15 rounded-xl px-4 py-3 text-sm text-teal-pale placeholder:text-teal/30 outline-none focus:border-teal/45 focus:ring-2 focus:ring-teal/[0.08] transition-all"
              type="text"
              placeholder="e.g. lobby-42"
              value={lobbyId}
              onChange={(e) => setLobbyId(e.target.value)}
              onKeyDown={handleKey}
              maxLength={64}
            />
          </div>

          {error && (
            <p className="text-xs text-red-300 bg-red-400/8 border border-red-400/20 rounded-lg px-3 py-2">{error}</p>
          )}

          <button
            onClick={handleJoin}
            className="flex items-center justify-center gap-2 mt-1 bg-linear-to-br from-teal-dark to-teal text-night font-bold text-sm rounded-xl py-3.5 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,200,150,0.3)] active:translate-y-0 transition-all"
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