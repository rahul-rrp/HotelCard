import { STORAGE_KEYS, DEFAULT_CUSTOM_THEME } from "@/lib/constants";

export function ThemeScript() {
  const script = `
    (function() {
      try {
        var theme = localStorage.getItem('${STORAGE_KEYS.THEME_MODE}');
        var customThemeStr = localStorage.getItem('${STORAGE_KEYS.CUSTOM_THEME}');
        var customTheme = customThemeStr ? JSON.parse(customThemeStr) : ${JSON.stringify(DEFAULT_CUSTOM_THEME)};

        if (theme === 'dark' || theme === 'custom') {
          document.documentElement.setAttribute('data-theme', theme);
        }

        if (theme === 'custom') {
          document.documentElement.style.setProperty('--bg-primary', customTheme.bgPrimary);
          document.documentElement.style.setProperty('--text-primary', customTheme.textPrimary);
          document.documentElement.style.setProperty('--accent-color', customTheme.accentColor);
          document.documentElement.style.setProperty('--card-bg', customTheme.cardBg);
        }
      } catch (e) {}
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
