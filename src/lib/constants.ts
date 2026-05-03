export const STORAGE_KEYS = {
  THEME_MODE: "app-theme-mode",
  CUSTOM_THEME: "app-custom-theme-config",
  RECENTLY_VIEWED: "recently-viewed-properties",
  SITE_CONTENT: "next-estates-site-content",
};

export const DEFAULT_CUSTOM_THEME = {
  bgPrimary: "#f8fafc",
  bgSecondary: "#f1f5f9",
  textPrimary: "#0f172a",
  textSecondary: "#475569",
  accentColor: "#6366f1",
  cardBg: "rgba(255, 255, 255, 0.8)",
  borderColor: "#e2e8f0",
};

export type ThemeConfig = typeof DEFAULT_CUSTOM_THEME;
