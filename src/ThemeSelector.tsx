"use client";

import { useSyncExternalStore } from "react";
import { getTheme, setTheme, THEME_EVENT, type Theme } from "./theme";

const OPTIONS: { value: Theme; label: string }[] = [
  { value: "system", label: "Automático" },
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
];

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

export function ThemeSelector() {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => "system");

  return (
    <div role="group" aria-label="Tema" className="inline-flex gap-1 rounded-card bg-surface-subtle p-1 text-ink">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={theme === option.value}
          onClick={() => setTheme(option.value)}
          className="rounded-lg px-2 py-1 text-xs font-semibold text-muted transition-colors focus-visible:outline-2 focus-visible:outline-focus aria-pressed:bg-surface aria-pressed:text-ink"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
