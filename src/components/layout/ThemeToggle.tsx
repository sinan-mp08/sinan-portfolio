"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

const STORAGE_KEY = "color-scheme";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", theme);
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const readTheme = (): Theme => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === "light" || stored === "dark") {
          return stored;
        }
      } catch {
        // Ignore storage errors (e.g. blocked site data)
      }
      return document.documentElement.dataset.theme === "light" ? "light" : "dark";
    };

    const initial = readTheme();
    applyTheme(initial);
    // Sync React state after mount from DOM/localStorage
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(initial);

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const next: Theme = event.newValue === "light" ? "light" : "dark";
        applyTheme(next);
        setTheme(next);
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleTheme = () => {
    const current: Theme =
      theme ?? (document.documentElement.dataset.theme === "light" ? "light" : "dark");
    const next: Theme = current === "dark" ? "light" : "dark";

    applyTheme(next);
    setTheme(next);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Theme still applied for this session even if persistence fails
    }
  };

  const label =
    theme === "light" ? "Switch to dark theme" : "Switch to light theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
