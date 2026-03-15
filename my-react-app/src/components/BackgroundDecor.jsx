export default function BackgroundDecor() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,200,150,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,150,0.04) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Radial glow — top-left */}
      <div
        className="absolute -top-40 -left-40 rounded-full"
        style={{
          width: 520,
          height: 520,
          background: "radial-gradient(circle, rgba(0,200,150,0.13) 0%, transparent 70%)",
        }}
      />

      {/* Radial glow — bottom-right */}
      <div
        className="absolute -bottom-40 -right-20 rounded-full"
        style={{
          width: 460,
          height: 460,
          background: "radial-gradient(circle, rgba(0,121,107,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Floating phone silhouette — hidden on small screens */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 hidden lg:flex flex-col items-center justify-center rounded-[2.5rem]"
        style={{
          width: 200,
          height: 380,
          border: "2px solid rgba(0,200,150,0.28)",
          background: "rgba(0,200,150,0.03)",
          boxShadow: "0 0 40px rgba(0,200,150,0.10)",
        }}
      >
        {/* Fake posts */}
        {[0,1,2].map((i) => (
          <div key={i} className="w-4/5 mb-3 rounded-xl overflow-hidden"
            style={{ background:"rgba(0,200,150,0.06)", border:"1px solid rgba(0,200,150,0.15)", padding:"10px" }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full" style={{ background:"rgb(0,200,150)" }}/>
              <div className="flex-1 h-2 rounded" style={{ background:"rgba(0,200,150,0.25)" }}/>
            </div>
            <div className="w-full h-14 rounded-lg" style={{ background:"rgba(0,200,150,0.09)" }}/>
            <div className="flex gap-3 mt-2">
              {["♥","💬","➤"].map((ic) => (
                <span key={ic} className="text-xs" style={{ color:"rgba(0,200,150,0.55)" }}>{ic}</span>
              ))}
            </div>
          </div>
        ))}
        {/* Bottom nav bar */}
        <div className="flex gap-4 mt-2">
          {["⊞","🔍","+","▶","○"].map((ic,i) => (
            <span key={i} className="text-xs" style={{ color:"rgba(0,200,150,0.45)" }}>{ic}</span>
          ))}
        </div>
      </div>
    </div>
  );
}