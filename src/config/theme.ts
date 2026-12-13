import { site } from "./site";

export const THEME_STORAGE_KEY = `${site.slug}-theme`;

export const accentColor = "#E85D9A";

export const themeScript = `(() => {
  try {
    const key = "${THEME_STORAGE_KEY}";
    const stored = localStorage.getItem(key);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored === "light" || stored === "dark" ? stored : prefersDark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
  } catch (_) {}
})();`;
