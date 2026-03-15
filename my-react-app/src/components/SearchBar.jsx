export function SearchBar({ query, onChange }) {
  return (
    <div className="relative w-full">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
        style={{ color: "rgb(0, 200, 150)" }}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search rooms…"
        className="w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 font-medium placeholder-opacity-40"
        style={{
          background: "rgba(0,200,150,0.05)",
          border: "1px solid rgba(0,200,150,0.18)",
          color: "rgb(224, 247, 242)",
          caretColor: "rgb(0, 200, 150)",
        }}
        onFocus={(e) => {
          e.target.style.border = "1px solid rgba(0,200,150,0.55)";
          e.target.style.boxShadow = "0 0 0 3px rgba(0,200,150,0.08)";
        }}
        onBlur={(e) => {
          e.target.style.border = "1px solid rgba(0,200,150,0.18)";
          e.target.style.boxShadow = "none";
        }}
      />
    </div>
  );
}