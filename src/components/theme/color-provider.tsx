"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { accentTextColors, contrastRatio, isHexColor } from "@/lib/contrast";

const STORAGE_KEY = "accent-color";
const DEFAULT_ACCENT = "#f5c518";
const INLINE_VARS = [
  "--primary",
  "--primary-foreground",
  "--accent",
  "--ring",
  "--accent-text-dark",
  "--accent-text-light",
];

type ColorContextValue = {
  accent: string;
  setAccent: (color: string) => void;
  reset: () => void;
};

const ColorContext = createContext<ColorContextValue | null>(null);

// The chosen accent, or null when the theme defaults apply.
// `undefined` means localStorage has not been read yet.
let chosen: string | null | undefined;
const listeners = new Set<() => void>();

function readStored(): string | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && isHexColor(saved) ? saved : null;
  } catch {
    return null;
  }
}

function getChosen(): string | null {
  if (chosen === undefined) chosen = readStored();
  return chosen;
}

function setChosen(color: string | null) {
  chosen = color;
  try {
    if (color) localStorage.setItem(STORAGE_KEY, color);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked. The color still applies until the page reloads.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

const setAccent = (color: string) => setChosen(color);
const reset = () => setChosen(null);

function applyAccent(color: string | null) {
  const { style } = document.documentElement;
  if (!color) {
    INLINE_VARS.forEach((name) => style.removeProperty(name));
    return;
  }
  const text = accentTextColors(color);
  style.setProperty("--primary", color);
  // Keeps the text on accent buttons readable, also for a dark custom accent.
  const darkText = contrastRatio(color, "#0a0b0d") >= contrastRatio(color, "#ffffff");
  style.setProperty("--primary-foreground", darkText ? "#0a0b0d" : "#ffffff");
  style.setProperty("--accent", color);
  style.setProperty("--ring", color);
  style.setProperty("--accent-text-dark", text.dark);
  style.setProperty("--accent-text-light", text.light);
}

export function ColorProvider({ children }: { children: ReactNode }) {
  const color = useSyncExternalStore(subscribe, getChosen, () => null);

  useEffect(() => applyAccent(color), [color]);

  return (
    <ColorContext.Provider
      value={{ accent: color ?? DEFAULT_ACCENT, setAccent, reset }}
    >
      {children}
    </ColorContext.Provider>
  );
}

export function useAccent() {
  const ctx = useContext(ColorContext);
  if (!ctx) throw new Error("useAccent must be used within ColorProvider");
  return ctx;
}
