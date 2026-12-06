import React from "react";
import { Calculator, MessageSquare, PackageCheck, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "1. İletişime Geçin",
    description:
      "Telefonla arayın veya WhatsApp'tan gönderi bilgilerinizi iletin.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "2. Anında Fiyat & Rota Alın",
    description:
      "Yurt dışı gönderiniz için en hızlı ve ekonomik çözümü hemen sunalım.",
    icon: Calculator,
  },
  {
    number: "03",
    title: "3. Güvenle Teslim Edelim",
    description:
      "Gönderinizi teslim alıp alıcısına sorunsuz ulaştıralım.",
    icon: PackageCheck,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="nasil-calisir"
      className="border-y border-slate-200/80 bg-[#F5F7FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9383A] sm:text-sm">
            Nasıl Çalışır?
          </p>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1B2A6B] sm:text-3xl lg:text-4xl">
            3 Adımda Gönderim
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Karmaşık prosedürlerle vakit kaybetmeyin. Bize ulaşın, gerisini 20
            yıllık saha tecrübemizle biz halledelim.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="relative mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12">
          {/* Desktop Subtle Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-11 hidden h-px bg-slate-300/80 md:block"
          />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2A6B] text-white shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="tabular-nums text-3xl font-extrabold tracking-tight text-slate-200">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#1B2A6B]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Grounded 20-Year Experience Assurance Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1B2A6B]/12 bg-white px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D9383A]/10 text-[#D9383A]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              <strong className="font-bold text-[#1B2A6B]">
                20 yıldır bu işi yapıyoruz:
              </strong>{" "}
              Yurt dışı taşımacılıkta söz verdiğimiz sürede, muhatabınız hep
              karşınızda.
            </p>
          </div>
          <a
            href="#iletisim"
            className="shrink-0 text-sm font-bold text-[#D9383A] transition-colors hover:text-[#1B2A6B]"
          >
            Hemen teklif al →
          </a>
        </div>
      </div>
    </section>
  );
}
