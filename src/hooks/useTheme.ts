"use client";

import { useCallback, useEffect, useState } from "react";
import {
  THEME_STORAGE_KEY,
  applyResolvedTheme,
  getSystemPrefersDark,
  nextPreference,
  persistPreference,
  readStoredPreference,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference,
} from "@/lib/theme";

type ThemeState = {
  preference: ThemePreference;
  resolved: ResolvedTheme;
};

function readClientThemeState(): ThemeState {
  const preference = readStoredPreference(
    window.localStorage.getItem(THEME_STORAGE_KEY)
  );
  const fromDom = document.body.dataset.theme;
  const resolved =
    fromDom === "light" || fromDom === "dark"
      ? fromDom
      : resolveTheme(preference, getSystemPrefersDark());

  return { preference, resolved };
}

export default function useTheme() {
  const [theme, setTheme] = useState<ThemeState>(() => {
    if (typeof window === "undefined") {
      return { preference: "system", resolved: "dark" };
    }
    return readClientThemeState();
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applySystem = (systemPrefersDark: boolean) => {
      const preference = readStoredPreference(
        window.localStorage.getItem(THEME_STORAGE_KEY)
      );
      if (preference !== "system") {
        return;
      }
      const resolved = resolveTheme("system", systemPrefersDark);
      applyResolvedTheme(resolved);
      setTheme({ preference: "system", resolved });
    };

    const onSystemChange = (event: MediaQueryListEvent) => {
      applySystem(event.matches);
    };

    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  const setPreference = useCallback((preference: ThemePreference) => {
    persistPreference(preference);
    const resolved = resolveTheme(preference, getSystemPrefersDark());
    applyResolvedTheme(resolved);
    setTheme({ preference, resolved });
  }, []);

  const cyclePreference = useCallback(() => {
    setPreference(nextPreference(theme.preference));
  }, [setPreference, theme.preference]);

  return {
    preference: theme.preference,
    resolved: theme.resolved,
    setPreference,
    cyclePreference,
  };
}
