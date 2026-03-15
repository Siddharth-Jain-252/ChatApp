import { useState } from "react";

export default function InputField({
  name, type = "text", placeholder, value,
  onChange, error, rightSlot, autoComplete,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="flex flex-col gap-1 w-full">
      <div
        className="relative flex items-center rounded-xl px-4 py-3 transition-all duration-200"
        style={{
          background: "rgba(0,200,150,0.06)",
          border: `1.5px solid ${
            error    ? "rgba(255,100,100,0.7)" :
            focused  ? "rgba(0,200,150,0.7)"   :
                       "rgba(0,200,150,0.18)"
          }`,
          boxShadow: focused && !error
            ? "0 0 0 3px rgba(0,200,150,0.10)"
            : "none",
        }}
      >
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "rgb(224,247,242)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.9rem",
            caretColor: "rgb(0,200,150)",
          }}
        />
        {rightSlot && <div className="ml-2 shrink-0">{rightSlot}</div>}
      </div>
      {error && (
        <p className="text-xs pl-1" style={{ color: "rgb(255,120,120)" }}>
          {error}
        </p>
      )}
    </div>
  );
}