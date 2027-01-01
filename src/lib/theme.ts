export const THEME_STORAGE_KEY = "theme";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export function isResolvedTheme(value: string | null | undefined): value is ResolvedTheme {
  return value === "light" || value === "dark";
}

export function readStoredPreference(raw: string | null): ThemePreference {
  return isResolvedTheme(raw) ? raw : "system";
}

export function getSystemPrefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function resolveTheme(
  preference: ThemePreference,
  systemPrefersDark: boolean
): ResolvedTheme {
  if (preference === "system") {
    return systemPrefersDark ? "dark" : "light";
  }
  return preference;
}

export function nextPreference(preference: ThemePreference): ThemePreference {
  if (preference === "system") {
    return "light";
  }
  if (preference === "light") {
    return "dark";
  }
  return "system";
}

export function persistPreference(preference: ThemePreference): void {
  if (preference === "system") {
    window.localStorage.removeItem(THEME_STORAGE_KEY);
    return;
  }
  window.localStorage.setItem(THEME_STORAGE_KEY, preference);
}

export function applyResolvedTheme(theme: ResolvedTheme): void {
  document.body.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}
