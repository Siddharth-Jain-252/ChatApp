import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { INTERESTS, CATEGORIES, MAX_SELECTIONS } from "../data/interests";
import { useInterestSelection } from "../hooks/useInterestSelection";
import { CategorySection } from "../components/CategorySection";
import { ProgressBar } from "../components/ProgressBar";

// 🔧 Change this to whatever route you want to navigate to after confirming
const CONFIRM_ROUTE = "/dashboard";

export default function App() {
  const navigate = useNavigate();
  const { selected, toggle, isSelected, isMaxed, count } = useInterestSelection();
  const [activeFilter, setActiveFilter] = useState("All");

  const remaining = MAX_SELECTIONS - count;
  const allCategories = ["All", ...CATEGORIES];

  const filteredInterests = activeFilter === "All"
    ? INTERESTS
    : INTERESTS.filter((i) => i.category === activeFilter);

  const groupedByCategory = CATEGORIES.reduce((acc, cat) => {
    const items = filteredInterests.filter((i) => i.category === cat);
    if (items.length) acc[cat] = items;
    return acc;
  }, {});

  function handleConfirm() {
    if (count !== MAX_SELECTIONS) return;

    // Selected interest IDs and full objects are passed as router state.
    // Access them on the next page with: const { interests } = useLocation().state
    const selectedInterests = INTERESTS.filter((i) => selected.has(i.id));
    navigate(CONFIRM_ROUTE, {
      state: { interests: selectedInterests },
    });
  }

  return (
    <div className="min-h-screen bg-[rgb(15,23,32)] text-white">
      {/* Subtle background texture */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,200,150,0.06),transparent_60%)]" />

      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[rgb(15,23,32)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                What are you into?
              </h1>
              <p className="text-xs text-white/40 mt-0.5">
                {isMaxed
                  ? "Great picks! Hit confirm when ready."
                  : `Choose ${remaining} more interest${remaining !== 1 ? "s" : ""}`}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <ProgressBar count={count} />
              <button
                onClick={handleConfirm}
                disabled={!isMaxed}
                className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-200 ${
                  isMaxed
                    ? "bg-[rgb(0,200,150)] text-[rgb(15,23,32)] hover:bg-[rgb(100,255,218)] shadow-lg shadow-[rgb(0,200,150)]/25"
                    : "bg-white/5 text-white/25 cursor-not-allowed"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Category filter tabs */}
      <div className="sticky top-18.25 sm:top-17.25 z-30 border-b border-white/5 bg-[rgb(15,23,32)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  activeFilter === cat
                    ? "bg-[rgb(0,200,150)]/15 text-[rgb(0,200,150)] border border-[rgb(0,200,150)]/30"
                    : "text-white/40 hover:text-white/70 border border-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-10">
        {Object.entries(groupedByCategory).map(([category, interests]) => (
          <CategorySection
            key={category}
            category={category}
            interests={interests}
            isSelected={isSelected}
            isMaxed={isMaxed}
            onToggle={toggle}
          />
        ))}
      </main>

      {/* Footer note */}
      <footer className="py-8 text-center text-xs text-white/20">
        Select exactly {MAX_SELECTIONS} interests to continue
      </footer>

    </div>
  );
}