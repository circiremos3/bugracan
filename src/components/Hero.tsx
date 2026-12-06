"use client";

import React from "react";
import { Award, Building2, Globe2, PackageCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";
import { ACTIVE_MEDIA } from "@/lib/media";

const BADGE_ICONS = [Globe2, PackageCheck, Building2] as const;

export function Hero() {
  const { t } = useLanguage();
  const isSplitPortrait = ACTIVE_MEDIA.heroMode === "split-portrait";

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden bg-[#131F52] text-white"
    >
      {/* Background layer */}
      {isSplitPortrait ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(217,56,58,0.16),_transparent_52%),linear-gradient(135deg,_#0E173D_0%,_#1B2A6B_58%,_#131F52_100%)]"
        />
      ) : (
        <div className="absolute inset-0">
          <img
            src={ACTIVE_MEDIA.heroImage}
            alt={t.hero.imageAlt}
            className="h-full w-full object-cover object-[72%_center] sm:object-right lg:object-center"
          />
          {/* Left Corporate Navy Gradient Overlay for Effortless Readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E173D]/92 via-[#1B2A6B]/85 to-[#0E173D]/90 lg:bg-gradient-to-r lg:from-[#0E173D]/97 lg:via-[#1B2A6B]/86 lg:to-[#1B2A6B]/18"
          />
        </div>
      )}

      {/* Foreground Content */}
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div
          className={
            isSplitPortrait
              ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10"
              : ""
          }
        >
          <div className={isSplitPortrait ? "lg:col-span-8" : "max-w-2xl"}>
            {/* Since-1999 Experience Trust Pill */}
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
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={buildWhatsAppUrl(t.defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#16A34A] px-5 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#15803D] active:scale-[0.98] sm:w-auto sm:px-6"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{t.hero.whatsappCta}</span>
              </a>

              <a
                href={CONTACT.phoneHref}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#D9383A] px-5 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#BC292B] active:scale-[0.98] sm:w-auto sm:px-6"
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

          {/* Right Framed Portrait (Only in custom portrait mode — exact 3:4 natural aspect, zero stretching/cropping) */}
          {isSplitPortrait && (
            <div className="flex justify-center lg:col-span-4 lg:justify-end">
              <div className="relative w-full max-w-[320px] sm:max-w-[335px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[26px] bg-gradient-to-tr from-[#D9383A]/35 via-white/10 to-white/20 blur-sm"
                />
                <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#0E173D] shadow-2xl shadow-black/40">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={ACTIVE_MEDIA.heroImage}
                      alt={t.hero.imageAlt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
