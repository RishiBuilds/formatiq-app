"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const subscribe = () => () => {};
const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  function handleToggle() {
    const currentlyDark =
      resolvedTheme === "dark" ||
      document.documentElement.classList.contains("dark");
    setTheme(currentlyDark ? "light" : "dark");
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={mounted ? label : "Toggle theme"}
      title={mounted ? label : "Toggle theme"}
      onClick={handleToggle}
    >
      <Sun className="hidden dark:block" strokeWidth={2.5} aria-hidden="true" />
      <Moon className="dark:hidden" strokeWidth={2.5} aria-hidden="true" />
    </Button>
  );
}