"use client";

import { useTheme } from "@/context/theme-context";
import React, { useSyncExternalStore } from "react";
import { BsMoon, BsSun } from "react-icons/bs";

const emptySubscribe = () => () => {};

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <button
      type="button"
      className="no-print fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface-elevated text-ink shadow-sm transition-colors hover:border-ink/40 hover:text-accent"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
          : "Toggle color theme"
      }
      title={
        mounted
          ? theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
          : "Toggle color theme"
      }
    >
      {mounted && theme === "dark" ? (
        <BsSun size={16} />
      ) : (
        <BsMoon size={15} />
      )}
    </button>
  );
}
