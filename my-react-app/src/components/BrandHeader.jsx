export default function BrandHeader() {
  return (
    <div className="flex flex-col items-center gap-3 mb-8">
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, rgb(0,200,150), rgb(0,121,107))",
          boxShadow: "0 8px 28px rgba(0,200,150,0.35)",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgb(15,23,32)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="1" fill="rgb(15,23,32)" stroke="none"/>
        </svg>
      </div>

      {/* Wordmark */}
      <div className="text-center">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{
            fontFamily: "'Syne', sans-serif",
            background: "linear-gradient(135deg, rgb(0,200,150), rgb(100,255,218))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Lumora
        </h1>
        <p
          className="text-sm mt-1 tracking-wide"
          style={{ color: "rgba(100,255,218,0.55)", fontFamily: "'DM Sans', sans-serif" }}
        >
          Share your world
        </p>
      </div>
    </div>
  );
}