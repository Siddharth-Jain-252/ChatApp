import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import SystemNotice from "./SystemNotice";
import { MESSAGE_TYPES } from "../constants";

export default function ChatWindow({ messages, currentUser }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <main
      className="flex-1 overflow-y-auto custom-scroll px-4 md:px-6 py-6"
      style={{ background: "rgb(15, 23, 32)" }}
    >
      <div className="flex flex-col gap-1 min-h-full justify-end">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-16">
            <span className="text-4xl" style={{ opacity: 0.3 }}>💬</span>
            <p className="text-sm" style={{ color: "rgba(0,200,150,0.4)" }}>
              No messages yet. Start the conversation!
            </p>
          </div>
        )}

        {messages.map((msg) =>
          msg.type === MESSAGE_TYPES.JOIN || msg.type === MESSAGE_TYPES.LEAVE
            ? <SystemNotice key={msg.id} message={msg} />
            : <MessageBubble key={msg.id} message={msg} isMine={msg.sender === currentUser} />
        )}

        <div ref={bottomRef} />
      </div>
    </main>
  );
}