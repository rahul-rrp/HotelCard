import { useState, useEffect } from "react";
import { STORAGE_KEYS, DEFAULT_CUSTOM_THEME, ThemeConfig } from "@/lib/constants";

export function useThemeBuilder() {
  const [mode, setMode] = useState<"light" | "dark" | "custom">("light");
  const [customTheme, setCustomTheme] = useState<ThemeConfig>(DEFAULT_CUSTOM_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedMode = localStorage.getItem(STORAGE_KEYS.THEME_MODE);
      if (savedMode === "light" || savedMode === "dark" || savedMode === "custom") {
        setMode(savedMode);
      }

      const savedTheme = localStorage.getItem(STORAGE_KEYS.CUSTOM_THEME);
      if (savedTheme) {
        try {
          setCustomTheme(JSON.parse(savedTheme));
        } catch {}
      }

      setMounted(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const updateMode = (newMode: "light" | "dark" | "custom") => {
    setMode(newMode);
    localStorage.setItem(STORAGE_KEYS.THEME_MODE, newMode);
    document.documentElement.setAttribute("data-theme", newMode);
    
    if (newMode === "custom") {
      applyCustomThemeVariables(customTheme);
    } else {
      removeCustomThemeVariables();
    }
  };

  const updateCustomColor = (key: keyof ThemeConfig, value: string) => {
    const updatedTheme = { ...customTheme, [key]: value };
    setCustomTheme(updatedTheme);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_THEME, JSON.stringify(updatedTheme));
    
    if (mode === "custom") {
      applyCustomThemeVariables(updatedTheme);
    }
  };

  const applyCustomThemeVariables = (theme: ThemeConfig) => {
    const root = document.documentElement;
    root.style.setProperty("--bg-primary", theme.bgPrimary);
    root.style.setProperty("--text-primary", theme.textPrimary);
    root.style.setProperty("--accent-color", theme.accentColor);
    root.style.setProperty("--card-bg", theme.cardBg);
  };

  const removeCustomThemeVariables = () => {
    const root = document.documentElement;
    const props = ["--bg-primary", "--text-primary", "--accent-color", "--card-bg"];
    props.forEach(p => root.style.removeProperty(p));
  };

  return {
    mode,
    customTheme,
    mounted,
    updateMode,
    updateCustomColor,
  };
}
