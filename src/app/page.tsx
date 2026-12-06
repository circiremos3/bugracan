import React from "react";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { QuickQuoteSection } from "@/components/QuickQuoteSection";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col">
        {/* A) Sabit Üst Menü */}
        <Navbar />

        <main className="flex-1">
          {/* B) Hero — İlk Ekran */}
          <Hero />

          {/* C) Hizmetlerimiz — 3 Net Kart */}
          <ServicesSection />

          {/* D) 3 Adımda Gönderim */}
          <HowItWorksSection />

          {/* E) Hızlı Teklif & İletişim Alanı */}
          <QuickQuoteSection />
        </main>

        {/* F) Sade Lacivert Footer & Sabit Aksiyon Butonları */}
        <Footer />
        <FloatingActions />
      </div>
    </LanguageProvider>
  );
}
