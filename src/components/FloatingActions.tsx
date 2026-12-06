"use client";

import React from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

export function FloatingActions() {
  const { t } = useLanguage();

  return (
    <div
      aria-label={t.floating.groupLabel}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 sm:bottom-6 sm:right-6 sm:gap-2.5"
    >
      {/* Floating Call Button */}
      <a
        href={CONTACT.phoneHref}
        aria-label={`${t.floating.callAriaPrefix} ${CONTACT.phoneDisplay}`}
        className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-full bg-[#D9383A] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-black/25 ring-2 ring-white/90 transition-all hover:scale-[1.03] hover:bg-[#BC292B] active:scale-[0.97] sm:min-h-[52px] sm:px-5"
      >
        <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
        <span>{t.floating.call}</span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(t.defaultWhatsAppMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.whatsappAria}
        className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-full bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-black/25 ring-2 ring-white/90 transition-all hover:scale-[1.03] hover:bg-[#15803D] active:scale-[0.97] sm:min-h-[52px] sm:px-5"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
        <span>{t.floating.whatsapp}</span>
      </a>
    </div>
  );
}
