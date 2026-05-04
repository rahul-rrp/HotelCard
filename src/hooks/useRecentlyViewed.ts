import { useState, useEffect } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { DEFAULT_SITE_CONTENT } from "@/lib/content";
import { Property } from "@/types";

export function useRecentlyViewed(properties: Property[] = DEFAULT_SITE_CONTENT.properties) {
  const [recentProps, setRecentProps] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
    if (stored) {
      try {
        const ids: string[] = JSON.parse(stored);
        const matchingProperties = ids
          .map(id => properties.find(p => p.id === id))
          .filter((p): p is Property => p !== undefined);
        setRecentProps(matchingProperties);
      } catch (e) {
        console.error("Error parsing recently viewed", e);
      }
    }
  }, [properties]);

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEYS.RECENTLY_VIEWED);
    setRecentProps([]);
  };

  return { recentProps, loading, clearHistory };
}
