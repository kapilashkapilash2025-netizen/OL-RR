"use client";

import type { Lang } from "@/types";
import { t } from "@/lib/i18n";

interface Props {
  lang: Lang;
  onChange: (l: Lang) => void;
}

export default function LanguageToggle({ lang, onChange }: Props) {
  return (
    <button
      className="btn btn-ghost"
      onClick={() => onChange(lang === "en" ? "ta" : "en")}
      aria-label="Toggle language"
    >
      🌐 {t(lang, "langToggle")}
    </button>
  );
}
