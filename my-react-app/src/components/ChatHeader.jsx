import React from "react";

export default function ChatHeader({ username, lobbyId, connected, onLeave }) {
  return (
    <header
      className="shrink-0 flex items-center justify-between px-4 md:px-6 py-3 border-b border-teal/[0.08]"
      style={{ background: "rgb(15, 23, 32)" }}
    >
      {/* Left: Logo + Lobby badge */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span style={{ color: "rgb(0,200,150)", fontSize: "1.4rem", lineHeight: 1 }}>◈</span>
          <span
            className="font-bold tracking-wider text-base"
            style={{ color: "rgb(100,255,218)", fontFamily: "monospace" }}
          >
            NexChat
          </span>
        </div>

        {/* Divider */}
        <span className="hidden sm:block w-px h-4" style={{ background: "rgba(0,200,150,0.2)" }} />

        {/* Lobby badge */}
        <div
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs"
          style={{
            background: "rgba(0,200,150,0.06)",
            border: "1px solid rgba(0,200,150,0.15)",
          }}
        >
          <span style={{ color: "rgba(0,200,150,0.5)" }}>Lobby</span>
          <span className="font-semibold" style={{ color: "rgb(100,255,218)" }}>
            {lobbyId}
          </span>
        </div>
      </div>

      {/* Right: Connection status + user chip + leave button */}
      <div className="flex items-center gap-2 md:gap-3">

        {/* Connection indicator */}
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
          style={{
            background: connected ? "rgba(0,200,150,0.08)" : "rgba(239,68,68,0.08)",
            border: `1px solid ${connected ? "rgba(0,200,150,0.2)" : "rgba(239,68,68,0.2)"}`,
            color: connected ? "rgb(0,200,150)" : "rgb(252,165,165)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: connected ? "rgb(0,200,150)" : "rgb(239,68,68)",
              boxShadow: connected ? "0 0 6px rgba(0,200,150,0.8)" : "none",
            }}
          />
          <span className="hidden sm:inline">{connected ? "Connected" : "Disconnected"}</span>
        </div>

        {/* User chip */}
        <div
          className="flex items-center gap-2 px-2.5 py-1 rounded-full text-xs"
          style={{
            background: "rgba(0,200,150,0.06)",
            border: "1px solid rgba(0,200,150,0.12)",
          }}
        >
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
            style={{
              background: "linear-gradient(135deg, rgb(0,121,107), rgb(0,200,150))",
              color: "rgb(15,23,32)",
            }}
          >
            {username.charAt(0).toUpperCase()}
          </span>
          <span
            className="hidden sm:inline font-medium max-w-[80px] truncate"
            style={{ color: "rgb(224,247,242)" }}
          >
            {username}
          </span>
        </div>

        {/* Leave button */}
        <button
          onClick={onLeave}
          title="Leave lobby"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
            color: "rgb(252,165,165)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.15)";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.08)";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.2)";
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span className="hidden sm:inline">Leave</span>
        </button>
      </div>
    </header>
  );
}