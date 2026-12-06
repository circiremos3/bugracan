"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";
import { ACTIVE_MEDIA } from "@/lib/media";

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hizmetler"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9383A] sm:text-sm">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1B2A6B] sm:text-3xl lg:text-4xl">
            {t.services.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t.services.subtitle}
          </p>
        </div>

        {/* 3 Service Cards — Clean 3-Column Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12 lg:gap-7">
          {t.services.items.map((service, index) => {
            const imageSrc = ACTIVE_MEDIA.serviceImages[index];
            return (
              <article
                key={imageSrc}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B2A6B]/30 hover:shadow-lg"
              >
                {/* Preserves exact aspect ratio for active media theme */}
                <div
                  className={`relative ${ACTIVE_MEDIA.serviceAspectClass} w-full overflow-hidden bg-slate-100`}
                >
                  <img
                    src={imageSrc}
                    alt={service.imageAlt}
                    loading="lazy"
                    className={`h-full w-full object-cover ${ACTIVE_MEDIA.serviceImagePositionClass} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <span className="absolute left-4 top-4 rounded-md bg-[#1B2A6B]/90 px-3 py-1 text-xs font-bold tracking-wide text-white backdrop-blur-sm">
                    {service.tag}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#1B2A6B]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <a
                      href={buildWhatsAppUrl(service.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D9383A] transition-colors hover:text-[#1B2A6B]"
                    >
                      <span>{t.services.askPrice}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
