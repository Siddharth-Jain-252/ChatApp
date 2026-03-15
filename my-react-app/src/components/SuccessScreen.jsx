import React from "react";
import { INTERESTS } from "../data/interests";

const SuccessScreen = ({ fields, onReset }) => {
  const selectedInterestObjects = INTERESTS.filter((i) =>
    fields.selectedInterests.includes(i.id)
  );

  return (
    <div className="flex flex-col items-center text-center gap-6 py-4 animate-fade-in">
      {/* Icon */}
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
        style={{
          background: "linear-gradient(135deg, rgb(0,200,150), rgb(0,121,107))",
          boxShadow: "0 0 40px rgba(0,200,150,0.4)",
        }}
      >
        🎉
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-1" style={{ color: "rgb(100, 255, 218)" }}>
          Room Created!
        </h2>
        <p className="text-sm" style={{ color: "rgb(100, 180, 160)" }}>
          Your chatroom is live and ready to join.
        </p>
      </div>

      {/* Summary Card */}
      <div
        className="w-full rounded-2xl p-5 text-left flex flex-col gap-4"
        style={{
          background: "rgba(0, 200, 150, 0.07)",
          border: "1px solid rgba(0, 200, 150, 0.25)",
        }}
      >
        <div>
          <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "rgb(0,121,107)" }}>
            Room Name
          </p>
          <p className="font-bold text-lg" style={{ color: "rgb(224, 247, 242)" }}>
            {fields.roomName}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "rgb(0,121,107)" }}>
            Description
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "rgb(180, 230, 218)" }}>
            {fields.description}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "rgb(0,121,107)" }}>
            Interests ({selectedInterestObjects.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedInterestObjects.map((i) => (
              <span
                key={i.id}
                className="text-xs px-2.5 py-1 rounded-full flex items-center gap-1"
                style={{
                  background: "rgba(0,200,150,0.15)",
                  color: "rgb(100, 255, 218)",
                  border: "1px solid rgba(0,200,150,0.3)",
                }}
              >
                {i.icon} {i.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onReset}
        className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
        style={{
          background: "rgba(0,200,150,0.1)",
          color: "rgb(100, 255, 218)",
          border: "1px solid rgba(0,200,150,0.3)",
        }}
      >
        ＋ Create Another Room
      </button>
    </div>
  );
};

export default SuccessScreen;