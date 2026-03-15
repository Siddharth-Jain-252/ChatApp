import React, { useState, useRef } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const handleSend = () => {
    if (!text.trim() || disabled) return;
    onSend(text.trim());
    setText("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const hasText = text.trim().length > 0 && !disabled;

  return (
    <footer
      className="shrink-0 px-4 md:px-6 pt-3 pb-4"
      style={{
        background: "rgb(15, 23, 32)",
        borderTop: "1px solid rgba(0, 200, 150, 0.08)",
      }}
    >
      <div
        className="flex items-end gap-3 rounded-3xl px-4 py-2 transition-all duration-200"
        style={{
          background: "rgb(22, 33, 46)",
          border: `1px solid ${disabled ? "rgba(0,200,150,0.08)" : "rgba(0,200,150,0.15)"}`,
          boxShadow: disabled ? "none" : undefined,
        }}
      >
        <textarea
          ref={inputRef}
          rows={1}
          className="flex-1 bg-transparent border-none outline-none resize-none text-sm leading-relaxed max-h-28 overflow-y-auto custom-scroll py-1.5"
          style={{
            color: "rgb(224, 247, 242)",
          }}
          placeholder={disabled ? "Connecting…" : "Type a message…"}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        <button
          onClick={handleSend}
          disabled={!hasText}
          className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-200 mb-0.5"
          style={
            hasText
              ? {
                  background: "linear-gradient(135deg, rgb(0,121,107), rgb(0,200,150))",
                  color: "rgb(15, 23, 32)",
                  boxShadow: "0 0 14px rgba(0,200,150,0.35)",
                  cursor: "pointer",
                }
              : {
                  background: "rgb(28, 41, 56)",
                  color: "rgba(0,200,150,0.3)",
                  cursor: "not-allowed",
                }
          }
          onMouseEnter={(e) => { if (hasText) e.currentTarget.style.transform = "scale(1.1)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
          aria-label="Send"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
      <p className="text-center mt-1.5 hidden md:block" style={{ fontSize: "11px", color: "rgba(0,200,150,0.25)" }}>
        Enter to send · Shift+Enter for new line
      </p>
    </footer>
  );
}