import React from "react";

function formatTime(id) {
  return new Date(Math.floor(id)).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MessageBubble({ message, isMine }) {
  return (
    <div className={`animate-slide-in flex items-end gap-2 max-w-full my-0.5 ${isMine ? "flex-row-reverse self-end" : "self-start"}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold border
        ${isMine
          ? "bg-linear-to-br from-teal-dark to-teal border-teal text-night"
          : "bg-linear-to-br from-night-4 to-night-3 border-teal/20 text-teal-light"
        }`}>
        {message.sender?.charAt(0).toUpperCase()}
      </div>

      {/* Bubble group */}
      <div className={`flex flex-col max-w-[72%] md:max-w-[60%] ${isMine ? "items-end" : "items-start"}`}>
        {!isMine && (
          <span className="text-[11px] font-semibold uppercase tracking-widest text-teal mb-1 ml-1">{message.sender}</span>
        )}
        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed wrap-break-words
          ${isMine
            ? "bg-linear-to-br from-teal-dark to-teal/85 text-night font-medium rounded-br-sm"
            : "bg-night-3 border border-teal/10 text-teal-pale rounded-bl-sm"
          }`}>
          {message.content}
        </div>
        <span className="text-[10px] text-teal/40 mt-1 mx-1">{formatTime(message.id)}</span>
      </div>
    </div>
  );
}