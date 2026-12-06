"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";
import { ShipmentTypeKey, useLanguage } from "@/lib/i18n";
import { ACTIVE_MEDIA } from "@/lib/media";

const SHIPMENT_TYPE_KEYS: readonly ShipmentTypeKey[] = [
  "parcel",
  "document",
  "commercial",
  "other",
];

const TRUST_ICONS = [ShieldCheck, Globe2, Clock] as const;

export function QuickQuoteSection() {
  const { t } = useLanguage();
  const c = t.contactSection;

  const [fullName, setFullName] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [shipmentType, setShipmentType] = useState<ShipmentTypeKey>("parcel");
  const [note, setNote] = useState("");
  const [hasValidationError, setHasValidationError] = useState(false);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedOrigin = origin.trim();
    const trimmedDestination = destination.trim();
    const trimmedNote = note.trim();

    if (!trimmedName || !trimmedOrigin || !trimmedDestination) {
      setHasValidationError(true);
      return;
    }

    setHasValidationError(false);

    const lines = [
      c.waIntro,
      "",
      `${c.waName}: ${trimmedName}`,
      `${c.waOrigin}: ${trimmedOrigin}`,
      `${c.waDestination}: ${trimmedDestination}`,
      `${c.waType}: ${c.shipmentTypes[shipmentType]}`,
    ];

    if (trimmedNote) {
      lines.push(`${c.waNote}: ${trimmedNote}`);
    }

    const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));
    setPreparedUrl(whatsappUrl);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="iletisim"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9383A] sm:text-sm">
            {c.eyebrow}
          </p>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1B2A6B] sm:text-3xl lg:text-4xl">
            {c.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {c.subtitle}
          </p>
        </div>

        {/* 2-Column Layout: Form + Direct Contact Card */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start">
          {/* Left: WhatsApp Quick Price Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1B2A6B] sm:text-xl">
                  {c.formTitle}
                </h3>
                <p className="text-sm text-slate-500">{c.formSubtitle}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Ad Soyad */}
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-sm font-semibold text-[#1B2A6B]"
                >
                  {c.nameLabel} <span className="text-[#D9383A]">*</span>
                </label>
                <input
                  id="quote-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (hasValidationError) setHasValidationError(false);
                  }}
                  placeholder={c.namePlaceholder}
                  className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1B2A6B] focus:outline-none focus:ring-2 focus:ring-[#1B2A6B]/15"
                />
              </div>

              {/* Nereden & Nereye */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-origin"
                    className="block text-sm font-semibold text-[#1B2A6B]"
                  >
                    {c.originLabel} <span className="text-[#D9383A]">*</span>
                  </label>
                  <input
                    id="quote-origin"
                    name="origin"
                    type="text"
                    required
                    value={origin}
                    onChange={(e) => {
                      setOrigin(e.target.value);
                      if (hasValidationError) setHasValidationError(false);
                    }}
                    placeholder={c.originPlaceholder}
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1B2A6B] focus:outline-none focus:ring-2 focus:ring-[#1B2A6B]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-destination"
                    className="block text-sm font-semibold text-[#1B2A6B]"
                  >
                    {c.destinationLabel}{" "}
                    <span className="text-[#D9383A]">*</span>
                  </label>
                  <input
                    id="quote-destination"
                    name="destination"
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      if (hasValidationError) setHasValidationError(false);
                    }}
                    placeholder={c.destinationPlaceholder}
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1B2A6B] focus:outline-none focus:ring-2 focus:ring-[#1B2A6B]/15"
                  />
                </div>
              </div>

              {/* Gönderi Türü */}
              <div>
                <span className="block text-sm font-semibold text-[#1B2A6B]">
                  {c.shipmentTypeLabel}
                </span>
                <div
                  role="radiogroup"
                  aria-label={c.shipmentTypeLabel}
                  className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {SHIPMENT_TYPE_KEYS.map((key) => {
                    const selected = shipmentType === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setShipmentType(key)}
                        className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                          selected
                            ? "border-[#1B2A6B] bg-[#1B2A6B] text-white shadow-sm"
                            : "border-slate-300 bg-white text-slate-700 hover:border-[#1B2A6B]/50 hover:bg-[#F5F7FA]"
                        }`}
                      >
                        {c.shipmentTypes[key]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Kısa Not */}
              <div>
                <label
                  htmlFor="quote-note"
                  className="block text-sm font-semibold text-[#1B2A6B]"
                >
                  {c.noteLabel}{" "}
                  <span className="font-normal text-slate-400">
                    {c.optionalTag}
                  </span>
                </label>
                <textarea
                  id="quote-note"
                  name="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={c.notePlaceholder}
                  className="mt-1.5 block w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1B2A6B] focus:outline-none focus:ring-2 focus:ring-[#1B2A6B]/15"
                />
              </div>

              {/* Validation Error */}
              {hasValidationError && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#D9383A]/30 bg-[#D9383A]/5 px-4 py-2.5 text-sm font-medium text-[#D9383A]"
                >
                  {c.validationError}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-bold text-white shadow-md shadow-[#16A34A]/20 transition-all hover:bg-[#15803D] active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{c.submitButton}</span>
              </button>

              {/* Fallback Direct Link Feedback */}
              {preparedUrl && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <p>
                    {c.preparedPrefix}{" "}
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline hover:text-emerald-700"
                    >
                      {c.preparedLink}
                    </a>
                    {c.preparedSuffix}
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Right: Prominent Corporate Direct Contact Box */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#1B2A6B] p-6 text-white shadow-lg sm:p-8 lg:col-span-5">
            {/* Top Crimson Brand Accent Bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-[#D9383A]"
            />

            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF787A]">
                    {c.directEyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                    {c.directHeading}
                  </h3>
                </div>
                {ACTIVE_MEDIA.contactPhoto && (
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-white/25 bg-white/10 shadow-md sm:h-24 sm:w-24">
                    <img
                      src={ACTIVE_MEDIA.contactPhoto}
                      alt="Zero Kargo"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-200">
                {c.directSubtitle}
              </p>

              {/* Large Readable Phone Block */}
              <div className="mt-6 rounded-xl border border-white/15 bg-white/8 p-5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {c.phoneLabel}
                </span>
                <a
                  href={CONTACT.phoneHref}
                  className="mt-1.5 block tabular-nums text-[26px] font-extrabold tracking-tight text-white transition-colors hover:text-[#FF787A] sm:text-[30px]"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 space-y-3">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#D9383A] px-5 py-3.5 text-base font-bold text-white shadow-sm transition-all hover:bg-[#BC292B] active:scale-[0.98]"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  <span className="tabular-nums">
                    {c.callNowPrefix} {CONTACT.phoneDisplay}
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl(t.defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-5 py-3.5 text-base font-bold text-white shadow-sm transition-all hover:bg-[#15803D] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>{c.whatsappWrite}</span>
                </a>
              </div>

              {/* Office Addresses Block */}
              <div className="mt-5 rounded-xl border border-white/15 bg-white/5 p-4">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {c.addressesLabel}
                </span>
                <div className="mt-3 divide-y divide-white/10">
                  {CONTACT.addresses.map((office, index) => (
                    <div
                      key={office.label}
                      className={`flex items-start gap-3 ${
                        index > 0 ? "pt-3" : ""
                      } ${index < CONTACT.addresses.length - 1 ? "pb-3" : ""}`}
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF787A]" />
                      <div className="min-w-0">
                        <p className="text-sm leading-relaxed text-white">
                          <span className="font-bold text-[#FF787A]">
                            {office.label}:
                          </span>{" "}
                          {office.fullAddress}
                        </p>
                        <a
                          href={office.mapsHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
                        >
                          <span>{c.viewOnMap}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trust Points Inside Contact Box */}
            <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-sm text-slate-200">
              {c.trustList.map((item, index) => {
                const Icon = TRUST_ICONS[index];
                return (
                  <li key={item} className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-[#FF787A]" />
                    <span>{item}</span>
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
