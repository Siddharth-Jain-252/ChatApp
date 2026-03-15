export function InterestCard({ interest, selected, disabled, onToggle }) {
  const { id, label, icon } = interest;
  const isActive = selected;
  const isDisabled = disabled && !selected;

  return (
    <button
      onClick={() => onToggle(id)}
      disabled={isDisabled}
      aria-pressed={isActive}
      aria-label={`${label} interest`}
      className={`
        group relative flex flex-col items-center justify-center gap-2
        rounded-2xl border-2 p-4 text-center
        transition-all duration-200 ease-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(0,200,150)] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(15,23,32)]
        ${isActive
          ? "border-[rgb(0,200,150)] bg-[rgb(0,200,150)]/10 shadow-lg shadow-[rgb(0,200,150)]/20 scale-[1.02]"
          : isDisabled
          ? "border-white/5 bg-white/2 opacity-35 cursor-not-allowed"
          : "border-white/10 bg-white/5 hover:border-[rgb(100,255,218)]/40 hover:bg-white/10 hover:scale-[1.01] cursor-pointer"
        }
      `}
    >
      {/* Check badge */}
      {isActive && (
        <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[rgb(0,200,150)] text-[10px] text-[rgb(15,23,32)] font-bold">
          ✓
        </span>
      )}

      <span className="text-2xl sm:text-3xl leading-none">{icon}</span>
      <span
        className={`text-xs sm:text-sm font-medium leading-tight ${
          isActive ? "text-[rgb(100,255,218)]" : "text-white/70 group-hover:text-white/90"
        }`}
      >
        {label}
      </span>
    </button>
  );
}