"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

// CSS picks the icon and the label from the theme class, so the server markup always
// matches. The fade is an animation because next-themes turns transitions off on change.
const FADE = "animate-in fade-in duration-200 motion-reduce:animate-none";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-11 shrink-0 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-accent-text"
    >
      <Sun aria-hidden className={`hidden size-4 dark:block ${FADE}`} />
      <Moon aria-hidden className={`size-4 dark:hidden ${FADE}`} />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </button>
  );
}
