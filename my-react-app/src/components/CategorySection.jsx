import { InterestCard } from "./InterestCard";

export function CategorySection({ category, interests, isSelected, isMaxed, onToggle }) {
  return (
    <section>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[rgb(0,200,150)]/70">
        {category}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {interests.map((interest) => (
          <InterestCard
            key={interest.id}
            interest={interest}
            selected={isSelected(interest.id)}
            disabled={isMaxed}
            onToggle={onToggle}
          />
        ))}
      </div>
    </section>
  );
}