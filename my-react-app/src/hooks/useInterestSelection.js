import { useState, useCallback } from "react";
import { MAX_SELECTIONS } from "../data/interests";

export function useInterestSelection() {
  const [selected, setSelected] = useState(new Set());

  const toggle = useCallback((id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < MAX_SELECTIONS) {
        next.add(id);
      }
      return next;
    });
  }, []);

  const clear = useCallback(() => setSelected(new Set()), []);

  const isSelected = useCallback((id) => selected.has(id), [selected]);
  const isMaxed = selected.size >= MAX_SELECTIONS;
  const count = selected.size;

  return { selected, toggle, clear, isSelected, isMaxed, count };
}