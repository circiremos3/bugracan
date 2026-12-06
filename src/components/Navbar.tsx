"use client";

import React, { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { ZeroKargoLogo } from "@/components/ZeroKargoLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.services, href: "#hizmetler" },
    { label: t.nav.howItWorks, href: "#nasil-calisir" },
    { label: t.nav.contact, href: "#iletisim" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      {/* Slim Mobile Top Language Strip — Always 1-tap reachable on mobile */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-[#F5F7FA] px-4 py-1.5 md:hidden">
        <span className="text-[11px] font-semibold tracking-wide text-[#1B2A6B]/80">
          {t.hero.badgePrimary}
        </span>
        <LanguageSwitcher compact />
      </div>

      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-2 px-4 sm:h-[76px] sm:gap-4 sm:px-6 lg:px-8">
        {/* Left: Corporate SVG Logo */}
        <a
          href="#"
          aria-label="Zero Kargo Transport Logistics"
          className="flex shrink-0 items-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A6B] focus-visible:ring-offset-2"
        >
          <ZeroKargoLogo variant="light" className="h-8 w-auto sm:h-11 lg:h-12" />
        </a>

        {/* Center: 3 Clean Anchor Links */}
        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[14px] font-semibold text-[#1B2A6B] transition-colors hover:text-[#D9383A] lg:text-[15px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Desktop Language Switcher + Prominent Red Call CTA */}
        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>

          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#D9383A] px-2.5 py-2.5 text-[12px] font-bold text-white shadow-sm transition-all hover:bg-[#BC292B] active:scale-[0.98] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[14px] lg:px-5 lg:py-3 lg:text-[15px]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="hidden xl:inline">{t.nav.callPrefix}</span>
            <span className="tabular-nums tracking-tight">
              {CONTACT.phoneDisplay}
            </span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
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
            {navLinks.map((link) => (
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
              href={buildWhatsAppUrl(t.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#15803D]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>{t.hero.whatsappCta}</span>
            </a>
            <a
              href={CONTACT.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D9383A] px-4 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#BC292B]"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">
                {t.hero.callCtaPrefix} {CONTACT.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
