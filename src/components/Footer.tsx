"use client";

import React from "react";
import { MapPin, Phone } from "lucide-react";
import { ZeroKargoLogo } from "@/components/ZeroKargoLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#131F52] text-white">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pb-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-8 md:flex-row md:items-center">
          {/* Logo, tagline & addresses */}
          <div className="max-w-lg">
            <a
              href="#"
              aria-label="Zero Kargo Transport Logistics"
              className="inline-block"
            >
              <ZeroKargoLogo variant="dark" className="h-12 w-auto" />
            </a>
            <p className="mt-3 text-sm text-slate-300">{t.footer.tagline}</p>
            <div className="mt-3 space-y-2">
              {CONTACT.addresses.map((office) => (
                <a
                  key={office.label}
                  href={office.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF787A]" />
                  <span>
                    <strong className="font-semibold text-white">
                      {office.label}:
                    </strong>{" "}
                    {office.fullAddress}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Direct Phone & WhatsApp Links */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white transition-colors hover:text-[#FF787A]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D9383A] text-white">
                <Phone className="h-5 w-5" />
              </span>
              <span className="tabular-nums">{CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={buildWhatsAppUrl(t.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/8 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#16A34A] hover:bg-[#16A34A]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.footer.whatsappLine}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-sm text-slate-400 sm:flex-row sm:items-center">
          <p>© Zero Kargo Transport Logistics</p>
          <p>{t.footer.bottomTagline}</p>
        </div>
      </div>
    </footer>
  );
}
