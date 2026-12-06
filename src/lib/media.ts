export type MediaTheme = "custom" | "logistics";

/**
 * Tek satırla eski lojistik görsellerine ve yerleşimine geri dönmek için
 * aşağıdaki değeri "logistics" yapmanız yeterlidir.
 * Tüm orijinal lojistik görselleri `public/images/` altında eksiksiz korunur.
 */
export const ACTIVE_MEDIA_THEME: MediaTheme = "logistics";

export interface MediaSet {
  heroMode: "split-portrait" | "full-bleed";
  heroImage: string;
  serviceAspectClass: string;
  serviceImagePositionClass: string;
  serviceImages: readonly [string, string, string];
  howItWorksPhoto?: string;
  contactPhoto?: string;
}

export const MEDIA_SETS: Record<MediaTheme, MediaSet> = {
  // Orijinal AI lojistik görselleri (eksiksiz korunur)
  logistics: {
    heroMode: "full-bleed",
    heroImage: "/images/hero-logistics.jpg",
    serviceAspectClass: "aspect-[16/10]",
    serviceImagePositionClass: "object-center",
    serviceImages: [
      "/images/service-international.jpg",
      "/images/service-multimodal.jpg",
      "/images/service-parcels.jpg",
    ],
  },
  // Yüklenen kurumsal ofis & portre fotoğrafları (doğal oranları korunarak, kırpılma/bozulma olmadan)
  custom: {
    heroMode: "split-portrait",
    heroImage: "/images/custom/hero-portrait.jpg",
    serviceAspectClass: "aspect-[3/4]",
    serviceImagePositionClass: "object-top",
    serviceImages: [
      "/images/custom/office-1.jpg",
      "/images/custom/office-2.jpg",
      "/images/custom/office-3.jpg",
    ],
    howItWorksPhoto: "/images/custom/extra-1.png",
    contactPhoto: "/images/custom/extra-2.png",
  },
};

export const ACTIVE_MEDIA: MediaSet = MEDIA_SETS[ACTIVE_MEDIA_THEME];
