"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const darkMode = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(darkMode ? "light" : "dark")}
      aria-label="Dark mode"
      aria-pressed={hydrated ? darkMode : undefined}
      className="grid size-11 cursor-pointer place-items-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Sun className="hidden size-4 dark:block" aria-hidden />
      <Moon className="size-4 dark:hidden" aria-hidden />
    </button>
  );
}
