"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { dictionaries, type Dictionary, type Locale } from "@/content/dictionaries";

export type ResolvedTheme = "light" | "dark";

interface AppContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  dict: Dictionary;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  resolvedTheme: ResolvedTheme;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LOCALE_STORAGE_KEY = "portfolio-locale";
const THEME_STORAGE_KEY = "color-scheme";
const STORE_EVENT = "portfolio:prefs-change";

function notifyStoreListeners() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORE_EVENT));
  }
}

function subscribeStorage(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === LOCALE_STORAGE_KEY ||
      event.key === THEME_STORAGE_KEY
    ) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const val = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (val === "ar" || val === "en") {
      return val;
    }
  } catch {
    // Ignore restricted storage contexts
  }
  return "en";
}

function getLocaleServerSnapshot(): Locale {
  return "en";
}

function getThemeOverrideSnapshot(): ResolvedTheme | null {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === "light" || val === "dark") {
      return val;
    }
  } catch {
    // Ignore restricted storage contexts
  }
  return null;
}

function getThemeOverrideServerSnapshot(): ResolvedTheme | null {
  return null;
}

function subscribeSystemTheme(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", callback);
  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getSystemThemeSnapshot(): ResolvedTheme {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getSystemThemeServerSnapshot(): ResolvedTheme {
  return "light";
}

function applyThemeToDocument(override: ResolvedTheme | null) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = override ?? "light dark";
  }
  if (override) {
    document.documentElement.setAttribute("data-theme", override);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeStorage,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  );

  const themeOverride = useSyncExternalStore(
    subscribeStorage,
    getThemeOverrideSnapshot,
    getThemeOverrideServerSnapshot
  );

  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    getSystemThemeServerSnapshot
  );

  const dir: "ltr" | "rtl" = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = dictionaries[locale].meta.title;
  }, [locale, dir]);

  useEffect(() => {
    applyThemeToDocument(themeOverride);
  }, [themeOverride]);

  const setLocale = useCallback((next: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    notifyStoreListeners();
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const resolvedTheme: ResolvedTheme = themeOverride ?? systemTheme;

  const toggleTheme = useCallback(() => {
    // Two-state toggle per Modern Web Guidance:
    // Flip opposite of currently rendered scheme; remove stored value when returning to system default.
    const currentSystem = getSystemThemeSnapshot();
    const currentlyRendered = themeOverride ?? currentSystem;
    const target: ResolvedTheme =
      currentlyRendered === "dark" ? "light" : "dark";
    const nextOverride = target === currentSystem ? null : target;

    applyThemeToDocument(nextOverride);
    try {
      if (nextOverride) {
        localStorage.setItem(THEME_STORAGE_KEY, nextOverride);
      } else {
        localStorage.removeItem(THEME_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
    notifyStoreListeners();
  }, [themeOverride]);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      dir,
      dict: dictionaries[locale],
      setLocale,
      toggleLocale,
      resolvedTheme,
      toggleTheme,
    }),
    [locale, dir, setLocale, toggleLocale, resolvedTheme, toggleTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}
