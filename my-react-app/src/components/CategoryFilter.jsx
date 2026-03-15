export function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-200"
            style={
              isActive
                ? {
                    background: "rgb(0, 200, 150)",
                    color: "rgb(15, 23, 32)",
                    boxShadow: "0 0 14px rgba(0,200,150,0.35)",
                  }
                : {
                    background: "rgba(0,200,150,0.07)",
                    color: "rgb(100, 255, 218)",
                    border: "1px solid rgba(0,200,150,0.2)",
                  }
            }
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}