"use client";

import React, { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { ZeroKargoLogo } from "@/components/ZeroKargoLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";

const NAV_LINKS = [
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Nasıl Çalışır?", href: "#nasil-calisir" },
  { label: "İletişim", href: "#iletisim" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-2 px-4 sm:h-[76px] sm:gap-4 sm:px-6 lg:px-8">
        {/* Left: Corporate SVG Logo */}
        <a
          href="#"
          aria-label="Zero Kargo Transport Logistics Ana Sayfa"
          className="flex shrink-0 items-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A6B] focus-visible:ring-offset-2"
        >
          <ZeroKargoLogo variant="light" className="h-8 w-auto sm:h-12" />
        </a>

        {/* Center: 3 Clean Anchor Links */}
        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-semibold text-[#1B2A6B] transition-colors hover:text-[#D9383A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Prominent Red Call CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#D9383A] px-2.5 py-2.5 text-[12px] font-bold text-white shadow-sm transition-all hover:bg-[#BC292B] active:scale-[0.98] sm:gap-2 sm:px-5 sm:py-3 sm:text-[15px]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Ara:</span>
            <span className="tabular-nums tracking-tight">
              {CONTACT.phoneDisplay}
            </span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#1B2A6B] transition-colors hover:bg-slate-50 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav aria-label="Mobil menü" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-[#1B2A6B] transition-colors hover:bg-[#F5F7FA] hover:text-[#D9383A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#15803D]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp&apos;tan Hemen Fiyat Al</span>
            </a>
            <a
              href={CONTACT.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D9383A] px-4 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#BC292B]"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">
                Hemen Ara: {CONTACT.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
