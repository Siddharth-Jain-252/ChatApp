import React from "react";
import { MESSAGE_TYPES } from "../constants";

export default function SystemNotice({ message }) {
  const isJoin = message.type === MESSAGE_TYPES.JOIN;
  return (
    <div className="animate-slide-in flex items-center gap-3 py-2">
      <span className="flex-1 h-px" style={{ background: "rgba(0,200,150,0.1)" }} />
      <span
        className="text-[11px] font-medium whitespace-nowrap px-3 py-1 rounded-full"
        style={
          isJoin
            ? {
                color: "rgb(0, 200, 150)",
                background: "rgba(0,200,150,0.08)",
                border: "1px solid rgba(0,200,150,0.2)",
              }
            : {
                color: "rgb(252, 165, 165)",
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
              }
        }
      >
        {isJoin ? "→" : "←"} {message.sender} {isJoin ? "joined the lobby" : "left the lobby"}
      </span>
      <span className="flex-1 h-px" style={{ background: "rgba(0,200,150,0.1)" }} />
    </div>
  );
}