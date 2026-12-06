import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CONTACT } from "@/lib/contact";
import { ACTIVE_MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  metadataBase: new URL("https://zerokargo.com"),
  title: "Zero Kargo Transport Logistics | Yurt Dışı Kargo ve Uluslararası Taşımacılık",
  description:
    "1999'dan beri Avrupa başta olmak üzere dünyanın her noktasına kara, hava ve deniz yoluyla hızlı ve güvenli yurt dışı kargo. Hemen arayın veya WhatsApp'tan fiyat alın: +90 537 422 26 26.",
  keywords: [
    "Zero Kargo",
    "Zero Kargo Transport Logistics",
    "yurt dışı kargo",
    "uluslararası kargo",
    "hava kargo",
    "uluslararası karayolu taşımacılığı",
    "deniz yolu taşımacılığı",
    "parsiyel taşımacılık",
    "Fatih kargo",
    "Zeytinburnu kargo",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Zero Kargo Transport Logistics | Yurt Dışı Kargo & Taşımacılık",
    description:
      "1999'dan beri dünyanın dört bir yanına kara, hava ve deniz yoluyla güvenli uluslararası taşımacılık. Tel & WhatsApp: +90 537 422 26 26",
    locale: "tr_TR",
    type: "website",
    images: [ACTIVE_MEDIA.heroImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#1B2A6B",
  width: "device-width",
  initialScale: 1,
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: `${CONTACT.brandName} ${CONTACT.brandSubtitle}`,
  telephone: "+905374222626",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Katip Kasım, Güvenlik Cd. No:1",
      addressLocality: "Fatih",
      addressRegion: "İstanbul",
      postalCode: "34000",
      addressCountry: "TR",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Gökalp, 46. Sk. No:65",
      addressLocality: "Zeytinburnu",
      addressRegion: "İstanbul",
      postalCode: "34020",
      addressCountry: "TR",
    },
  ],
  foundingDate: "1999",
  description:
    "1999'dan beri dünyanın her noktasına kara, hava ve deniz yoluyla yurt dışı kargo ve uluslararası taşımacılık.",
  areaServed: "Worldwide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-[#1B2A6B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
