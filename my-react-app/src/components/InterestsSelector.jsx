import React, { useState } from "react";
import { INTERESTS, MAX_INTERESTS } from "../data/interests";

const InterestTag = ({ interest, selected, onToggle, disabled }) => (
  <button
    type="button"
    onClick={() => onToggle(interest.id)}
    disabled={disabled && !selected}
    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border focus:outline-none focus:ring-2"
    style={{
      background: selected ? "rgb(0, 200, 150)" : "rgba(0, 200, 150, 0.06)",
      color: selected ? "rgb(15, 23, 32)" : "rgb(100, 255, 218)",
      borderColor: selected ? "rgb(0, 200, 150)" : "rgba(100, 255, 218, 0.2)",
      opacity: disabled && !selected ? 0.35 : 1,
      cursor: disabled && !selected ? "not-allowed" : "pointer",
      transform: selected ? "scale(1.03)" : "scale(1)",
      boxShadow: selected ? "0 0 12px rgba(0, 200, 150, 0.35)" : "none",
    }}
  >
    <span>{interest.icon}</span>
    <span>{interest.label}</span>
  </button>
);

const InterestsSelector = ({ selected, onToggle, error }) => {
  const [search, setSearch] = useState("");

  const filtered = INTERESTS.filter((i) =>
    i.label.toLowerCase().includes(search.toLowerCase())
  );

  const atMax = selected.length >= MAX_INTERESTS;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold tracking-wide" style={{ color: "rgb(100, 255, 218)" }}>
          Interests
        </label>
        <span
          className="text-xs font-mono px-2 py-0.5 rounded-full"
          style={{
            background: atMax ? "rgba(0,200,150,0.15)" : "rgba(100,255,218,0.08)",
            color: atMax ? "rgb(0, 200, 150)" : "rgb(100, 180, 160)",
            border: `1px solid ${atMax ? "rgb(0,200,150)" : "rgba(100,255,218,0.15)"}`,
          }}
        >
          {selected.length} / {MAX_INTERESTS}
        </span>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search interests..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-all duration-200"
        style={{
          background: "rgba(0, 200, 150, 0.06)",
          border: "1px solid rgba(100, 255, 218, 0.2)",
          color: "rgb(224, 247, 242)",
        }}
      />

      {/* Grid */}
      <div
        className="rounded-xl p-3 max-h-56 overflow-y-auto"
        style={{
          background: "rgba(0, 0, 0, 0.2)",
          border: "1px solid rgba(100, 255, 218, 0.1)",
        }}
      >
        {filtered.length === 0 ? (
          <p className="text-center text-sm py-4" style={{ color: "rgb(100, 180, 160)" }}>
            No interests found.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {filtered.map((interest) => (
              <InterestTag
                key={interest.id}
                interest={interest}
                selected={selected.includes(interest.id)}
                onToggle={onToggle}
                disabled={atMax}
              />
            ))}
          </div>
        )}
      </div>

      {atMax && !error && (
        <p className="text-xs" style={{ color: "rgb(0, 200, 150)" }}>
          ✓ Maximum interests selected.
        </p>
      )}
      {error && (
        <p className="text-xs font-medium flex items-center gap-1" style={{ color: "rgb(255, 100, 100)" }}>
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
};

export default InterestsSelector;