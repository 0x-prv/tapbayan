
"use client";

import { useLanguage } from "@/components/layout/language-provider";

export function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-strong)] p-1 font-semibold ${
        compact ? "text-[10px]" : "text-xs"
      }`}
      role="group"
      aria-label={t("Select language", "Pumili ng wika")}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="English"
        aria-pressed={language === "en"}
        className={`rounded-full transition-colors duration-200 ${
          compact ? "px-2 py-1" : "px-2.5 py-1.5"
        } ${
          language === "en"
            ? "bg-[var(--action)] text-[var(--action-text)]"
            : "opacity-75 hover:opacity-100"
        }`}
      >
        EN
      </button>

      <span
        className="opacity-30"
        aria-hidden="true"
      >
        |
      </span>

      <button
        type="button"
        onClick={() => setLanguage("tl")}
        aria-label="Tagalog"
        aria-pressed={language === "tl"}
        className={`rounded-full transition-colors duration-200 ${
          compact ? "px-2 py-1" : "px-2.5 py-1.5"
        } ${
          language === "tl"
            ? "bg-[var(--action)] text-[var(--action-text)]"
            : "opacity-75 hover:opacity-100"
        }`}
      >
        TL
      </button>
    </div>
  );
}
