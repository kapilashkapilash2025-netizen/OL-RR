"use client";

import type { Theme } from "@/types";

interface Props {
  theme: Theme;
  onChange: (t: Theme) => void;
}

export default function ThemeToggle({ theme, onChange }: Props) {
  return (
    <button
      className="btn btn-ghost"
      onClick={() => onChange(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
