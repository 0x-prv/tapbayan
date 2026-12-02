
"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "./theme-provider";
import { useLanguage } from "./language-provider";

function SunIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  );
}

const subscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const mounted = useIsMounted();

  const isDark = mounted ? theme === "dark" : true;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={!mounted}
      aria-label={t(
        isDark ? "Switch to light mode" : "Switch to dark mode",
        isDark ? "Lumipat sa light mode" : "Lumipat sa dark mode"
      )}
      title={t(
        isDark ? "Switch to light mode" : "Switch to dark mode",
        isDark ? "Lumipat sa light mode" : "Lumipat sa dark mode"
      )}
      className="
        inline-flex h-11 w-11 items-center justify-center
        rounded-control border border-[var(--border-strong)]
        bg-[var(--surface)] text-[var(--foreground)]
        transition-all duration-300
        hover:border-[var(--border-strong)]
        hover:text-[var(--gold-text)]
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[var(--border-strong)]
        disabled:cursor-default
      "
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
