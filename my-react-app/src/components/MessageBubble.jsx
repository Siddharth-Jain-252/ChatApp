import React from "react";

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MessageBubble({ message, isMine }) {
  return (
    <div
      className={`animate-slide-in flex items-end gap-2 max-w-full my-0.5 ${
        isMine ? "flex-row-reverse self-end" : "self-start"
      }`}
    >
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold"
        style={
          isMine
            ? {
                background: "linear-gradient(135deg, rgb(0,121,107), rgb(0,200,150))",
                color: "rgb(15, 23, 32)",
                border: "1px solid rgb(0,200,150)",
              }
            : {
                background: "rgb(28, 41, 56)",
                color: "rgb(100, 255, 218)",
                border: "1px solid rgba(0,200,150,0.2)",
              }
        }
      >
        {message.sender?.charAt(0).toUpperCase()}
      </div>

      {/* Bubble group */}
      <div
        className={`flex flex-col max-w-[72%] md:max-w-[60%] ${
          isMine ? "items-end" : "items-start"
        }`}
      >
        {!isMine && (
          <span
            className="text-[11px] font-semibold uppercase tracking-widest mb-1 ml-1"
            style={{ color: "rgb(0, 200, 150)" }}
          >
            {message.sender}
          </span>
        )}
        <div
          className={`px-4 py-2.5 text-sm leading-relaxed break-words ${
            isMine ? "rounded-2xl rounded-br-sm" : "rounded-2xl rounded-bl-sm"
          }`}
          style={
            isMine
              ? {
                  background: "linear-gradient(135deg, rgb(0,121,107), rgba(0,200,150,0.85))",
                  color: "rgb(15, 23, 32)",
                  fontWeight: 500,
                }
              : {
                  background: "rgb(22, 33, 46)",
                  color: "rgb(224, 247, 242)",
                  border: "1px solid rgba(0,200,150,0.1)",
                }
          }
        >
          {message.content}
        </div>
        <span
          className="text-[10px] mt-1 mx-1"
          style={{ color: "rgba(0,200,150,0.4)" }}
        >
          {formatTime(message.timestamp ?? message.id)}
        </span>
      </div>
    </div>
  );
}