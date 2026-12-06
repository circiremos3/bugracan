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

const SHIPMENT_TYPES = ["Koli", "Evrak", "Ticari Yük", "Diğer"] as const;
type ShipmentType = (typeof SHIPMENT_TYPES)[number];

export function QuickQuoteSection() {
  const [fullName, setFullName] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [shipmentType, setShipmentType] = useState<ShipmentType>("Koli");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedOrigin = origin.trim();
    const trimmedDestination = destination.trim();
    const trimmedNote = note.trim();

    if (!trimmedName || !trimmedOrigin || !trimmedDestination) {
      setError(
        "Lütfen Ad Soyad, Nereden ve Nereye bilgilerini eksiksiz doldurun."
      );
      return;
    }

    setError(null);

    const lines = [
      "Merhaba Zero Kargo, yurt dışı gönderim hakkında bilgi ve fiyat almak istiyorum.",
      "",
      `Ad Soyad: ${trimmedName}`,
      `Nereden: ${trimmedOrigin}`,
      `Nereye: ${trimmedDestination}`,
      `Gönderi Türü: ${shipmentType}`,
    ];

    if (trimmedNote) {
      lines.push(`Kısa Not: ${trimmedNote}`);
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
            Hızlı Teklif &amp; İletişim
          </p>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1B2A6B] sm:text-3xl lg:text-4xl">
            Gönderiniz İçin Hemen Fiyat Alın
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Bilgilerinizi yazıp doğrudan WhatsApp&apos;tan iletin veya bizi hemen
            arayın.
          </p>
        </div>

        {/* 2-Column Layout: Form + Direct Contact Card */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left: WhatsApp Quick Price Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1B2A6B] sm:text-xl">
                  WhatsApp Hızlı Fiyat Formu
                </h3>
                <p className="text-sm text-slate-500">
                  Bilgileriniz düzenli bir mesaj olarak WhatsApp&apos;ta hazır
                  açılır.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Ad Soyad */}
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-sm font-semibold text-[#1B2A6B]"
                >
                  Ad Soyad <span className="text-[#D9383A]">*</span>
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
                    if (error) setError(null);
                  }}
                  placeholder="Örn. Mehmet Demir"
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
                    Nereden (Şehir/Ülke) <span className="text-[#D9383A]">*</span>
                  </label>
                  <input
                    id="quote-origin"
                    name="origin"
                    type="text"
                    required
                    value={origin}
                    onChange={(e) => {
                      setOrigin(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Örn. İstanbul / Türkiye"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1B2A6B] focus:outline-none focus:ring-2 focus:ring-[#1B2A6B]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-destination"
                    className="block text-sm font-semibold text-[#1B2A6B]"
                  >
                    Nereye (Şehir/Ülke) <span className="text-[#D9383A]">*</span>
                  </label>
                  <input
                    id="quote-destination"
                    name="destination"
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Örn. Berlin / Almanya"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1B2A6B] focus:outline-none focus:ring-2 focus:ring-[#1B2A6B]/15"
                  />
                </div>
              </div>

              {/* Gönderi Türü */}
              <div>
                <span className="block text-sm font-semibold text-[#1B2A6B]">
                  Gönderi Türü
                </span>
                <div
                  role="radiogroup"
                  aria-label="Gönderi Türü"
                  className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {SHIPMENT_TYPES.map((type) => {
                    const selected = shipmentType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setShipmentType(type)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                          selected
                            ? "border-[#1B2A6B] bg-[#1B2A6B] text-white shadow-sm"
                            : "border-slate-300 bg-white text-slate-700 hover:border-[#1B2A6B]/50 hover:bg-[#F5F7FA]"
                        }`}
                      >
                        {type}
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
                  Kısa Not{" "}
                  <span className="font-normal text-slate-400">(İsteğe bağlı)</span>
                </label>
                <textarea
                  id="quote-note"
                  name="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tahmini ağırlık, adet veya aciliyet bilgisini yazabilirsiniz."
                  className="mt-1.5 block w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1B2A6B] focus:outline-none focus:ring-2 focus:ring-[#1B2A6B]/15"
                />
              </div>

              {/* Validation Error */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#D9383A]/30 bg-[#D9383A]/5 px-4 py-2.5 text-sm font-medium text-[#D9383A]"
                >
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-bold text-white shadow-md shadow-[#16A34A]/20 transition-all hover:bg-[#15803D] active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>WhatsApp&apos;tan Gönder</span>
              </button>

              {/* Fallback Direct Link Feedback */}
              {preparedUrl && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <p>
                    Mesajınız hazırlandı. WhatsApp penceresi otomatik açılmadıysa{" "}
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline hover:text-emerald-700"
                    >
                      buraya tıklayarak gönderin
                    </a>
                    .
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF787A]">
                Doğrudan İletişim
              </p>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white">
                Hemen Arayın, Fiyatı Anında Öğrenin
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-200">
                20 yıldır bu işi yapıyoruz. Yurt dışı tüm gönderilerinizde
                doğrudan bize ulaşın, en uygun rota ve teslimat bilgisini hemen
                paylaşalım.
              </p>

              {/* Large Readable Phone Block */}
              <div className="mt-6 rounded-xl border border-white/15 bg-white/8 p-5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Telefon &amp; WhatsApp Hattı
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
                    Hemen Ara: {CONTACT.phoneDisplay}
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-5 py-3.5 text-base font-bold text-white shadow-sm transition-all hover:bg-[#15803D] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>WhatsApp&apos;tan Hemen Yaz</span>
                </a>
              </div>

              {/* Office Addresses Block */}
              <div className="mt-5 rounded-xl border border-white/15 bg-white/5 p-4">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Adreslerimiz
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
                          <span>Haritada Görüntüle</span>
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
              <li className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF787A]" />
                <span>20 yıllık uluslararası taşımacılık tecrübesi</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe2 className="h-4 w-4 shrink-0 text-[#FF787A]" />
                <span>Avrupa başta olmak üzere dünya geneline gönderim</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#FF787A]" />
                <span>Tek koliden ticari yüklere hızlı fiyat dönüşü</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
