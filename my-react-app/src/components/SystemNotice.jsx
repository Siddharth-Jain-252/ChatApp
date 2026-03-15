import React from "react";
import { MESSAGE_TYPES } from "../constants";

export default function SystemNotice({ message }) {
  const isJoin = message.type === MESSAGE_TYPES.JOIN;
  return (
    <div className="animate-slide-in flex items-center gap-3 py-2">
      <span className="flex-1 h-px bg-teal/10" />
      <span className={`text-[11px] font-medium whitespace-nowrap px-3 py-1 rounded-full border
        ${isJoin
          ? "text-teal bg-teal/[0.08] border-teal/20"
          : "text-red-300 bg-red-400/6 border-red-400/20"
        }`}>
        {isJoin ? "→" : "←"} {message.sender} {isJoin ? "joined the lobby" : "left the lobby"}
      </span>
      <span className="flex-1 h-px bg-teal/10" />
    </div>
  );
}