"use client";

import React from "react";
import { Award, Building2, Globe2, PackageCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

const BADGE_ICONS = [Globe2, PackageCheck, Building2] as const;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden bg-[#131F52] text-white"
    >
      {/* Background Photo */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-logistics.jpg"
          alt={t.hero.imageAlt}
          className="h-full w-full object-cover object-[72%_center] sm:object-right lg:object-center"
        />
        {/* Left Corporate Navy Gradient Overlay for Effortless Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E173D]/92 via-[#1B2A6B]/85 to-[#0E173D]/90 lg:bg-gradient-to-r lg:from-[#0E173D]/97 lg:via-[#1B2A6B]/86 lg:to-[#1B2A6B]/18"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="max-w-2xl">
          {/* 20-Year Experience Trust Pill */}
          <div className="mb-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-sm sm:px-4 sm:text-sm">
            <Award className="h-4 w-4 shrink-0 text-[#FF6B6D]" aria-hidden="true" />
            <span>{t.hero.badgePrimary}</span>
            <span
              className="hidden h-1 w-1 rounded-full bg-white/50 sm:inline-block"
              aria-hidden="true"
            />
            <span className="hidden text-white/90 sm:inline">
              {t.hero.badgeSecondary}
            </span>
          </div>

          {/* Primary Headline */}
          <h1 className="text-[30px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[42px] lg:text-[50px]">
            {t.hero.headline}
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl(t.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#15803D] active:scale-[0.98] sm:w-auto sm:px-7"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{t.hero.whatsappCta}</span>
            </a>

            <a
              href={CONTACT.phoneHref}
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#D9383A] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#BC292B] active:scale-[0.98] sm:w-auto sm:px-7"
            >
              <Phone className="h-5 w-5 shrink-0" />
              <span className="tabular-nums">
                {t.hero.callCtaPrefix} {CONTACT.phoneDisplay}
              </span>
            </a>
          </div>

          {/* 3 Compact Trust Badges */}
          <div className="mt-9 border-t border-white/15 pt-6">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-white/95 sm:text-[15px]">
              {t.hero.trustBadges.map((label, index) => {
                const Icon = BADGE_ICONS[index];
                return (
                  <li key={label} className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#FF6B6D]"
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                    {index < t.hero.trustBadges.length - 1 && (
                      <span
                        className="ml-4 hidden text-white/30 sm:inline"
                        aria-hidden="true"
                      >
                        •
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
