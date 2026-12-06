"use client";

import React from "react";
import { Locale, useLanguage } from "@/lib/i18n";

function FlagIcon({ locale }: { locale: Locale }) {
  if (locale === "tr") {
    return (
      <svg
        viewBox="0 0 24 16"
        className="h-3 w-4 shrink-0 rounded-[2px] ring-1 ring-black/10"
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#E30A17" />
        <circle cx="9.6" cy="8" r="4.1" fill="#FFFFFF" />
        <circle cx="10.7" cy="8" r="3.25" fill="#E30A17" />
        <polygon
          points="14.2,8 15.8,8.55 14.8,7.2 14.8,8.8 15.8,7.45"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (locale === "en") {
    return (
      <svg
        viewBox="0 0 24 16"
        className="h-3 w-4 shrink-0 rounded-[2px] ring-1 ring-black/10"
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#012169" />
        <path
          d="M0 0L24 16M24 0L0 16"
          stroke="#FFFFFF"
          strokeWidth="3.2"
        />
        <path
          d="M0 0L24 16M24 0L0 16"
          stroke="#C8102E"
          strokeWidth="1.6"
        />
        <path
          d="M12 0V16M0 8H24"
          stroke="#FFFFFF"
          strokeWidth="5"
        />
        <path
          d="M12 0V16M0 8H24"
          stroke="#C8102E"
          strokeWidth="2.8"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3 w-4 shrink-0 rounded-[2px] ring-1 ring-black/15"
      aria-hidden="true"
    >
      <rect width="24" height="5.34" y="0" fill="#FFFFFF" />
      <rect width="24" height="5.34" y="5.33" fill="#0039A6" />
      <rect width="24" height="5.34" y="10.66" fill="#D52B1E" />
    </svg>
  );
}

const LANGUAGES: { code: Locale; label: string; title: string }[] = [
  { code: "tr", label: "TR", title: "Türkçe" },
  { code: "en", label: "EN", title: "English" },
  { code: "ru", label: "RU", title: "Русский" },
];

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F5F7FA] p-0.5"
    >
      {LANGUAGES.map((lang) => {
        const active = locale === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLocale(lang.code)}
            aria-pressed={active}
            title={lang.title}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-md font-bold transition-all ${
              compact ? "px-1.5 py-1 text-[11px]" : "px-2 py-1.5 text-xs"
            } ${
              active
                ? "bg-[#1B2A6B] text-white shadow-xs"
                : "text-slate-600 hover:bg-white hover:text-[#1B2A6B]"
            }`}
          >
            <FlagIcon locale={lang.code} />
            <span>{lang.label}</span>
          </button>
        );
      })}
    </div>
  );
}
