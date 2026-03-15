import { useState, useMemo } from "react";

export function useFilter(items) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return items.filter((room) => {
      const matchesQuery =
        room.name.toLowerCase().includes(query.toLowerCase()) ||
        room.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || room.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [items, query, activeCategory]);

  return { query, setQuery, activeCategory, setActiveCategory, filtered };
}