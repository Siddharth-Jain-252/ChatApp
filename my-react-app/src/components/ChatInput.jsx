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

  const hasText = text.trim() && !disabled;

  return (
    <footer className="shrink-0 bg-night border-t border-teal/10 px-4 md:px-6 pt-3 pb-3">
      <div className={`flex items-end gap-3 bg-night-3 border rounded-3xl px-4 py-2 transition-all duration-200
        ${disabled ? "border-teal/10" : "border-teal/15 focus-within:border-teal/40 focus-within:shadow-[0_0_24px_rgba(0,200,150,0.12)]"}`}>
        <textarea
          ref={inputRef}
          rows={1}
          className="flex-1 bg-transparent border-none outline-none resize-none text-sm text-teal-pale placeholder:text-teal/30 leading-relaxed max-h-28 overflow-y-auto custom-scroll py-1.5"
          placeholder={disabled ? "Connecting…" : "Type a message…"}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        <button
          onClick={handleSend}
          disabled={!hasText}
          className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-200 mb-0.5
            ${hasText
              ? "bg-linear-to-br from-teal-dark to-teal text-night shadow-[0_0_14px_rgba(0,200,150,0.35)] hover:scale-110"
              : "bg-night-4 text-teal/30 cursor-not-allowed"
            }`}
          aria-label="Send"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
      <p className="text-center text-[11px] text-teal/25 mt-1.5 hidden md:block">
        Enter to send · Shift+Enter for new line
      </p>
    </footer>
  );
}