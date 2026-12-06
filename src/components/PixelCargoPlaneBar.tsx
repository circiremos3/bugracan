"use client";

import React from "react";
import { Locale, useLanguage } from "@/lib/i18n";

const LABELS: Record<Locale, { from: string; to: string; aria: string }> = {
  tr: {
    from: "İSTANBUL",
    to: "DÜNYA",
    aria: "İstanbul'dan dünyaya uçak kargo pixel animasyonu",
  },
  en: {
    from: "ISTANBUL",
    to: "WORLDWIDE",
    aria: "Pixel-art air cargo animation from Istanbul worldwide",
  },
  ru: {
    from: "СТАМБУЛ",
    to: "ВЕСЬ МИР",
    aria: "Пиксельная анимация авиадоставки из Стамбула по всему миру",
  },
};

function PixelBoxIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      width="20"
      height="20"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Brown kraft cargo box with navy strapping & red seal */}
      <rect x="1" y="2" width="12" height="10" fill="#B47A44" />
      <rect x="2" y="3" width="10" height="8" fill="#D59A5E" />
      {/* Box top lid highlight */}
      <rect x="1" y="2" width="12" height="2" fill="#E3B178" />
      {/* Center navy tape */}
      <rect x="6" y="2" width="2" height="10" fill="#1B2A6B" />
      {/* Horizontal red seal */}
      <rect x="1" y="6" width="12" height="1" fill="#D9383A" />
      {/* Crisp pixel outline accents */}
      <rect x="1" y="11" width="12" height="1" fill="#8C5A2B" />
    </svg>
  );
}

function PixelGlobeIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      width="20"
      height="20"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Corporate navy ocean circle */}
      <rect x="4" y="1" width="6" height="12" fill="#1B2A6B" />
      <rect x="2" y="2" width="10" height="10" fill="#1B2A6B" />
      <rect x="1" y="4" width="12" height="6" fill="#1B2A6B" />
      {/* Bright blue sea highlight */}
      <rect x="4" y="2" width="6" height="10" fill="#2B459E" />
      <rect x="2" y="4" width="10" height="6" fill="#2B459E" />
      {/* Pixel continents */}
      <rect x="3" y="4" width="3" height="2" fill="#22C55E" />
      <rect x="4" y="6" width="2" height="3" fill="#22C55E" />
      <rect x="8" y="3" width="3" height="2" fill="#22C55E" />
      <rect x="7" y="5" width="3" height="2" fill="#22C55E" />
      <rect x="9" y="7" width="2" height="3" fill="#22C55E" />
      {/* Red destination pin dot */}
      <rect x="9" y="4" width="2" height="2" fill="#D9383A" />
    </svg>
  );
}

function PixelCloud({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 9"
      width="28"
      height="14"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="1" width="6" height="2" fill="#FFFFFF" />
      <rect x="2" y="3" width="13" height="2" fill="#FFFFFF" />
      <rect x="1" y="5" width="16" height="3" fill="#E2E8F0" />
      <rect x="2" y="5" width="14" height="2" fill="#FFFFFF" />
    </svg>
  );
}

function PixelCargoPlane() {
  return (
    <svg
      viewBox="0 0 42 18"
      width="74"
      height="32"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="block"
    >
      {/* Trailing pixel cargo parcel + contrail puffs */}
      <g className="animate-pixel-trail">
        <rect x="0" y="9" width="2" height="2" fill="#CBD5E1" />
        <rect x="4" y="8" width="2" height="2" fill="#94A3B8" />
      </g>
      {/* Tiny pixel parcel box tucked behind/below */}
      <rect x="7" y="10" width="5" height="5" fill="#D59A5E" />
      <rect x="9" y="10" width="1" height="5" fill="#1B2A6B" />
      <rect x="7" y="12" width="5" height="1" fill="#D9383A" />

      {/* Tail fin (Corporate Navy + Red tip) */}
      <rect x="14" y="2" width="3" height="2" fill="#D9383A" />
      <rect x="14" y="4" width="4" height="4" fill="#1B2A6B" />
      <rect x="15" y="6" width="4" height="2" fill="#1B2A6B" />

      {/* Upper wing */}
      <rect x="24" y="3" width="4" height="2" fill="#1B2A6B" />
      <rect x="25" y="5" width="5" height="2" fill="#2B459E" />

      {/* Main fuselage (Crisp white + navy belly + red cargo stripe) */}
      <rect x="15" y="7" width="21" height="4" fill="#FFFFFF" />
      <rect x="36" y="8" width="4" height="3" fill="#FFFFFF" />
      <rect x="40" y="9" width="2" height="2" fill="#1B2A6B" />
      {/* Dynamic crimson stripe */}
      <rect x="15" y="9" width="23" height="1" fill="#D9383A" />
      {/* Corporate navy belly */}
      <rect x="16" y="11" width="23" height="2" fill="#1B2A6B" />

      {/* Cockpit pixel window */}
      <rect x="35" y="7" width="3" height="2" fill="#1B2A6B" />
      <rect x="36" y="7" width="1" height="1" fill="#60A5FA" />

      {/* Foreground wing + engine pod */}
      <rect x="23" y="11" width="7" height="2" fill="#2B459E" />
      <rect x="22" y="13" width="6" height="2" fill="#1B2A6B" />
      <rect x="25" y="15" width="3" height="1" fill="#D9383A" />
    </svg>
  );
}

export function PixelCargoPlaneBar() {
  const { locale } = useLanguage();
  const label = LABELS[locale];

  return (
    <div
      role="img"
      aria-label={label.aria}
      className="mt-8 flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-2xs sm:gap-4 sm:px-5"
    >
      {/* Origin Pixel Badge */}
      <div className="flex shrink-0 items-center gap-2">
        <PixelBoxIcon />
        <span className="font-mono text-[11px] font-bold tracking-wider text-[#1B2A6B] sm:text-xs">
          {label.from}
        </span>
      </div>

      {/* Animated Pixel Sky Corridor */}
      <div className="relative h-9 flex-1 overflow-hidden rounded-lg border border-slate-100 bg-gradient-to-r from-[#EEF2FA] via-[#F8FAFC] to-[#EEF2FA]">
        {/* Subtle Pixel Clouds */}
        <PixelCloud className="animate-pixel-cloud absolute left-[16%] top-1 opacity-90" />
        <PixelCloud className="animate-pixel-cloud absolute left-[54%] top-0.5 opacity-80" />
        <PixelCloud className="animate-pixel-cloud absolute left-[82%] top-1.5 opacity-85" />

        {/* Dashed Pixel Flight Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#1B2A6B]/20"
        />

        {/* Flying Pixel Cargo Airplane */}
        <div className="animate-pixel-flight absolute top-1/2 -translate-y-1/2">
          <div className="animate-pixel-bob">
            <PixelCargoPlane />
          </div>
        </div>
      </div>

      {/* Destination Pixel Badge */}
      <div className="flex shrink-0 items-center gap-2">
        <span className="font-mono text-[11px] font-bold tracking-wider text-[#1B2A6B] sm:text-xs">
          {label.to}
        </span>
        <PixelGlobeIcon />
      </div>
    </div>
  );
}
