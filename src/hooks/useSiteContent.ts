"use client";

import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { DEFAULT_SITE_CONTENT, normalizeSiteContent } from "@/lib/content";
import { SiteContent } from "@/types";

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = localStorage.getItem(STORAGE_KEYS.SITE_CONTENT);

      if (stored) {
        try {
          setContent(normalizeSiteContent(JSON.parse(stored)));
        } catch {
          setContent(DEFAULT_SITE_CONTENT);
        }
      }

      setMounted(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const saveContent = useCallback((nextContent: SiteContent) => {
    const normalized = normalizeSiteContent(nextContent);
    localStorage.setItem(STORAGE_KEYS.SITE_CONTENT, JSON.stringify(normalized));
    setContent(normalized);
  }, []);

  const resetContent = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.SITE_CONTENT);
    setContent(DEFAULT_SITE_CONTENT);
  }, []);

  return { content, mounted, saveContent, resetContent };
}
