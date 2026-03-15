import { INTERESTS } from "../data/interests";

export function SuccessModal({ selected, onReset }) {
  const selectedInterests = INTERESTS.filter((i) => selected.has(i.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-[rgb(0,200,150)]/30 bg-[rgb(15,23,32)] p-8 shadow-2xl shadow-[rgb(0,200,150)]/10">
        {/* Icon */}
        <div className="mb-5 flex justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[rgb(0,200,150)]/15 text-3xl">
            🎯
          </span>
        </div>

        <h3 className="mb-1 text-center text-xl font-bold text-white">
          Perfect Selection!
        </h3>
        <p className="mb-6 text-center text-sm text-white/50">
          Here are your 10 chosen interests
        </p>

        {/* Selected list */}
        <ul className="mb-7 grid grid-cols-2 gap-2">
          {selectedInterests.map((i) => (
            <li
              key={i.id}
              className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs text-white/80"
            >
              <span>{i.icon}</span>
              <span className="truncate">{i.label}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onReset}
            className="flex-1 rounded-xl border border-white/10 py-3 text-sm font-medium text-white/60 hover:border-white/20 hover:text-white/80 transition-colors"
          >
            Start Over
          </button>
          <button
            onClick={() => alert("Interests saved!")}
            className="flex-1 rounded-xl bg-[rgb(0,200,150)] py-3 text-sm font-bold text-[rgb(15,23,32)] hover:bg-[rgb(100,255,218)] transition-colors"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}