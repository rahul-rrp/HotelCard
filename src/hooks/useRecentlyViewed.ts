import { useState, useEffect } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import propertiesData from "@/data/properties.json";
import { Property } from "@/types";

export function useRecentlyViewed() {
  const [recentProps, setRecentProps] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for UI demonstration
    const timer = setTimeout(() => {
      const stored = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
      if (stored) {
        try {
          const ids: string[] = JSON.parse(stored);
          const properties = ids
            .map(id => (propertiesData as Property[]).find(p => p.id === id))
            .filter((p): p is Property => p !== undefined);
          setRecentProps(properties);
        } catch (e) {
          console.error("Error parsing recently viewed", e);
        }
      }
      setLoading(false);
    }, 800); // 800ms simulated load time

    return () => clearTimeout(timer);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEYS.RECENTLY_VIEWED);
    setRecentProps([]);
  };

  return { recentProps, loading, clearHistory };
}
