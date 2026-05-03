"use client";

import { useEffect } from "react";
import { STORAGE_KEYS } from "@/lib/constants";

export function ViewTracker({ id }: { id: string }) {
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
    let ids: string[] = [];
    if (stored) {
      try {
        ids = JSON.parse(stored);
      } catch {}
    }
    
    // Remove if already exists to put it at the front
    ids = ids.filter(itemId => itemId !== id);
    ids.unshift(id);
    
    // Keep only last 5
    if (ids.length > 5) ids = ids.slice(0, 5);
    
    localStorage.setItem(STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(ids));
  }, [id]);

  return null;
}
