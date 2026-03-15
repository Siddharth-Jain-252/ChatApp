import { MAX_SELECTIONS } from "../data/interests";

export function ProgressBar({ count }) {
//   const pct = (count / MAX_SELECTIONS) * 100;
  const done = count === MAX_SELECTIONS;

  return (
    <div className="flex items-center gap-4">
      {/* Dots */}
      <div className="flex gap-1.5">
        {Array.from({ length: MAX_SELECTIONS }).map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              i < count
                ? "bg-[rgb(0,200,150)] scale-110"
                : "bg-white/15"
            }`}
          />
        ))}
      </div>

      {/* Label */}
      <span
        className={`text-sm font-semibold tabular-nums whitespace-nowrap ${
          done ? "text-[rgb(0,200,150)]" : "text-white/50"
        }`}
      >
        {count} / {MAX_SELECTIONS}
      </span>
    </div>
  );
}