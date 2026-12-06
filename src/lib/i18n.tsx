"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "tr" | "en" | "ru";
export type ShipmentTypeKey = "parcel" | "document" | "commercial" | "other";

export interface Dictionary {
  metaTitle: string;
  nav: {
    services: string;
    howItWorks: string;
    contact: string;
    callPrefix: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    badgePrimary: string;
    badgeSecondary: string;
    headline: string;
    subtitle: string;
    whatsappCta: string;
    callCtaPrefix: string;
    trustBadges: [string, string, string];
    imageAlt: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    askPrice: string;
    items: [
      {
        title: string;
        description: string;
        tag: string;
        imageAlt: string;
        whatsappPrompt: string;
      },
      {
        title: string;
        description: string;
        tag: string;
        imageAlt: string;
        whatsappPrompt: string;
      },
      {
        title: string;
        description: string;
        tag: string;
        imageAlt: string;
        whatsappPrompt: string;
      }
    ];
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string }
    ];
    assuranceStrong: string;
    assuranceBody: string;
    assuranceCta: string;
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    originLabel: string;
    originPlaceholder: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    shipmentTypeLabel: string;
    shipmentTypes: Record<ShipmentTypeKey, string>;
    noteLabel: string;
    optionalTag: string;
    notePlaceholder: string;
    validationError: string;
    submitButton: string;
    preparedPrefix: string;
    preparedLink: string;
    preparedSuffix: string;
    waIntro: string;
    waName: string;
    waOrigin: string;
    waDestination: string;
    waType: string;
    waNote: string;
    directEyebrow: string;
    directHeading: string;
    directSubtitle: string;
    phoneLabel: string;
    callNowPrefix: string;
    whatsappWrite: string;
    addressesLabel: string;
    viewOnMap: string;
    trustList: [string, string, string];
  };
  footer: {
    tagline: string;
    whatsappLine: string;
    bottomTagline: string;
  };
  floating: {
    groupLabel: string;
    call: string;
    callAriaPrefix: string;
    whatsapp: string;
    whatsappAria: string;
  };
  defaultWhatsAppMessage: string;
}

export const TRANSLATIONS: Record<Locale, Dictionary> = {
  tr: {
    metaTitle:
      "Zero Kargo Transport Logistics | Yurt Dışı Kargo ve Uluslararası Taşımacılık",
    nav: {
      services: "Hizmetler",
      howItWorks: "Nasıl Çalışır?",
      contact: "İletişim",
      callPrefix: "Ara:",
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
      languageLabel: "Dil seçimi",
    },
    hero: {
      badgePrimary: "1999'dan Beri Güvenle",
      badgeSecondary: "Uluslararası Lojistik Tecrübesi",
      headline: "Yurt Dışına, Her Yere, Her Şekilde Kargo.",
      subtitle:
        "Avrupa başta olmak üzere dünyanın dört bir yanına kara, hava ve deniz yoluyla hızlı, güvenli ve zahmetsiz uluslararası taşımacılık. Tek koliden ticari yüklere kadar 1999'dan beri yanınızdayız.",
      whatsappCta: "WhatsApp'tan Hemen Fiyat Al",
      callCtaPrefix: "Hemen Ara:",
      trustBadges: [
        "Dünya Geneli Gönderim",
        "Kapıdan Kapıya Teslimat",
        "Bireysel & Kurumsal Çözüm",
      ],
      imageAlt:
        "Zero Kargo uluslararası hava ve karayolu taşımacılığı operasyon görüntüsü",
    },
    services: {
      eyebrow: "Hizmetlerimiz",
      heading: "Uluslararası Her Rota İçin Net Çözüm",
      subtitle:
        "1999'dan beri yurt dışı taşımacılık yapıyoruz. Tek bir evraktan ticari yüklere kadar her gönderiyi dünyaya güvenle ulaştırıyoruz.",
      askPrice: "WhatsApp'tan fiyat sor",
      items: [
        {
          title: "Yurt Dışı Kargo",
          description:
            "Avrupa başta olmak üzere dünyanın her noktasına kapıdan kapıya uluslararası gönderim.",
          tag: "Uluslararası",
          imageAlt: "Uluslararası hava kargo uçağı yükleme operasyonu",
          whatsappPrompt:
            "Merhaba, yurt dışı kargo gönderimi hakkında bilgi ve fiyat almak istiyorum.",
        },
        {
          title: "Kara, Hava ve Deniz Taşımacılığı",
          description:
            "Acil uçak kargodan ekonomik karayolu ve parsiyel taşımacılığa kadar yükünüze en uygun seçenek.",
          tag: "Çok Modlu",
          imageAlt:
            "Konteyner limanı ve deniz-karayolu kombine taşımacılık operasyonu",
          whatsappPrompt:
            "Merhaba, uluslararası kara, hava veya deniz yolu taşımacılığı hakkında bilgi ve fiyat almak istiyorum.",
        },
        {
          title: "Her Boyutta Gönderi",
          description:
            "Evrak, koli, kişisel eşya veya ticari yük fark etmeksizin özenli taşıma.",
          tag: "Tek Koliden Yüke",
          imageAlt:
            "Özenle paketlenmiş kargo kolileri, evrak ve paletli gönderiler",
          whatsappPrompt:
            "Merhaba, yurt dışı gönderimim için uygun kargo seçeneği ve fiyat bilgisi almak istiyorum.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Nasıl Çalışır?",
      heading: "3 Adımda Gönderim",
      subtitle:
        "Karmaşık prosedürlerle vakit kaybetmeyin. Bize ulaşın, gerisini 1999'dan beri süren saha tecrübemizle biz halledelim.",
      steps: [
        {
          title: "1. İletişime Geçin",
          description:
            "Telefonla arayın veya WhatsApp'tan gönderi bilgilerinizi iletin.",
        },
        {
          title: "2. Anında Fiyat & Rota Alın",
          description:
            "Yurt dışı gönderiniz için en hızlı ve ekonomik çözümü hemen sunalım.",
        },
        {
          title: "3. Güvenle Teslim Edelim",
          description:
            "Gönderinizi teslim alıp alıcısına sorunsuz ulaştıralım.",
        },
      ],
      assuranceStrong: "1999'dan beri bu işi yapıyoruz:",
      assuranceBody:
        "Yurt dışı taşımacılıkta söz verdiğimiz sürede, muhatabınız hep karşınızda.",
      assuranceCta: "Hemen teklif al →",
    },
    contactSection: {
      eyebrow: "Hızlı Teklif & İletişim",
      heading: "Gönderiniz İçin Hemen Fiyat Alın",
      subtitle:
        "Bilgilerinizi yazıp doğrudan WhatsApp'tan iletin veya bizi hemen arayın.",
      formTitle: "WhatsApp Hızlı Fiyat Formu",
      formSubtitle:
        "Bilgileriniz düzenli bir mesaj olarak WhatsApp'ta hazır açılır.",
      nameLabel: "Ad Soyad",
      namePlaceholder: "Örn. Mehmet Demir",
      originLabel: "Nereden (Şehir/Ülke)",
      originPlaceholder: "Örn. İstanbul / Türkiye",
      destinationLabel: "Nereye (Şehir/Ülke)",
      destinationPlaceholder: "Örn. Berlin / Almanya",
      shipmentTypeLabel: "Gönderi Türü",
      shipmentTypes: {
        parcel: "Koli",
        document: "Evrak",
        commercial: "Ticari Yük",
        other: "Diğer",
      },
      noteLabel: "Kısa Not",
      optionalTag: "(İsteğe bağlı)",
      notePlaceholder:
        "Tahmini ağırlık, adet veya aciliyet bilgisini yazabilirsiniz.",
      validationError:
        "Lütfen Ad Soyad, Nereden ve Nereye bilgilerini eksiksiz doldurun.",
      submitButton: "WhatsApp'tan Gönder",
      preparedPrefix:
        "Mesajınız hazırlandı. WhatsApp penceresi otomatik açılmadıysa",
      preparedLink: "buraya tıklayarak gönderin",
      preparedSuffix: ".",
      waIntro:
        "Merhaba Zero Kargo, yurt dışı gönderim hakkında bilgi ve fiyat almak istiyorum.",
      waName: "Ad Soyad",
      waOrigin: "Nereden",
      waDestination: "Nereye",
      waType: "Gönderi Türü",
      waNote: "Kısa Not",
      directEyebrow: "Doğrudan İletişim",
      directHeading: "Hemen Arayın, Fiyatı Anında Öğrenin",
      directSubtitle:
        "1999'dan beri bu işi yapıyoruz. Yurt dışı tüm gönderilerinizde doğrudan bize ulaşın, en uygun rota ve teslimat bilgisini hemen paylaşalım.",
      phoneLabel: "Telefon & WhatsApp Hattı",
      callNowPrefix: "Hemen Ara:",
      whatsappWrite: "WhatsApp'tan Hemen Yaz",
      addressesLabel: "Adreslerimiz",
      viewOnMap: "Haritada Görüntüle",
      trustList: [
        "1999'dan beri uluslararası taşımacılık tecrübesi",
        "Avrupa başta olmak üzere dünya geneline gönderim",
        "Tek koliden ticari yüklere hızlı fiyat dönüşü",
      ],
    },
    footer: {
      tagline: "1999'dan beri dünya geneline güvenilir uluslararası taşımacılık.",
      whatsappLine: "WhatsApp Hattı",
      bottomTagline: "Uluslararası Kara, Hava ve Deniz Taşımacılığı",
    },
    floating: {
      groupLabel: "Hızlı iletişim butonları",
      call: "Ara",
      callAriaPrefix: "Hemen Ara:",
      whatsapp: "WhatsApp",
      whatsappAria: "WhatsApp ile hemen mesaj gönder",
    },
    defaultWhatsAppMessage:
      "Merhaba, yurt dışı kargo gönderimi hakkında bilgi ve fiyat almak istiyorum.",
  },

  en: {
    metaTitle:
      "Zero Kargo Transport Logistics | International Cargo & Freight Forwarding",
    nav: {
      services: "Services",
      howItWorks: "How It Works",
      contact: "Contact",
      callPrefix: "Call:",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Language selector",
    },
    hero: {
      badgePrimary: "Trusted Since 1999",
      badgeSecondary: "International Logistics Expertise",
      headline: "International Shipping, Anywhere, Any Way.",
      subtitle:
        "Fast, reliable, and hassle-free international shipping by road, air, and sea to Europe and worldwide. From a single parcel to commercial freight, we have been delivering since 1999.",
      whatsappCta: "Get Instant Quote on WhatsApp",
      callCtaPrefix: "Call Now:",
      trustBadges: [
        "Worldwide Delivery",
        "Door-to-Door Service",
        "Personal & Commercial",
      ],
      imageAlt: "Zero Kargo international air and road logistics operation",
    },
    services: {
      eyebrow: "Our Services",
      heading: "Clear Solutions for Every International Route",
      subtitle:
        "Operating in international logistics since 1999, we deliver everything from single documents to commercial freight safely worldwide.",
      askPrice: "Ask price on WhatsApp",
      items: [
        {
          title: "International Cargo",
          description:
            "Door-to-door international delivery to Europe and destinations across the globe.",
          tag: "Worldwide",
          imageAlt: "International air cargo aircraft loading operation",
          whatsappPrompt:
            "Hello, I would like information and a price quote for international shipping.",
        },
        {
          title: "Road, Air & Sea Freight",
          description:
            "From urgent air cargo to economical road and partial freight—the right option for your load.",
          tag: "Multimodal",
          imageAlt: "Container port and sea-road multimodal logistics terminal",
          whatsappPrompt:
            "Hello, I would like a quote for international road, air, or sea freight.",
        },
        {
          title: "Shipments of Every Size",
          description:
            "Careful handling for documents, parcels, personal belongings, and commercial cargo alike.",
          tag: "Parcel to Freight",
          imageAlt: "Carefully packed shipping cartons, document mailers, and pallets",
          whatsappPrompt:
            "Hello, I need the best international shipping option and price for my shipment.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How It Works",
      heading: "Ship in 3 Simple Steps",
      subtitle:
        "Skip complicated paperwork. Reach out directly and let our field experience since 1999 handle the rest.",
      steps: [
        {
          title: "1. Get in Touch",
          description:
            "Call us or send your shipment details directly on WhatsApp.",
        },
        {
          title: "2. Instant Quote & Route",
          description:
            "We immediately offer the fastest and most economical international option.",
        },
        {
          title: "3. Safe Delivery",
          description:
            "We pick up your shipment and deliver it smoothly to the recipient.",
        },
      ],
      assuranceStrong: "In the business since 1999:",
      assuranceBody:
        "On-time international delivery with a real contact person at every step.",
      assuranceCta: "Get a quote now →",
    },
    contactSection: {
      eyebrow: "Quick Quote & Contact",
      heading: "Get a Price Quote Right Away",
      subtitle:
        "Fill in your route details to send directly via WhatsApp, or call us now.",
      formTitle: "WhatsApp Quick Quote Form",
      formSubtitle:
        "Your details open neatly formatted in WhatsApp, ready to send.",
      nameLabel: "Full Name",
      namePlaceholder: "e.g. John Smith",
      originLabel: "From (City / Country)",
      originPlaceholder: "e.g. Istanbul / Turkey",
      destinationLabel: "To (City / Country)",
      destinationPlaceholder: "e.g. Berlin / Germany",
      shipmentTypeLabel: "Shipment Type",
      shipmentTypes: {
        parcel: "Parcel",
        document: "Document",
        commercial: "Commercial",
        other: "Other",
      },
      noteLabel: "Short Note",
      optionalTag: "(Optional)",
      notePlaceholder:
        "Estimated weight, piece count, or delivery urgency...",
      validationError:
        "Please fill in your Full Name, Origin, and Destination.",
      submitButton: "Send via WhatsApp",
      preparedPrefix:
        "Your message is ready. If WhatsApp did not open automatically,",
      preparedLink: "click here to send",
      preparedSuffix: ".",
      waIntro:
        "Hello Zero Kargo, I would like information and a price quote for an international shipment.",
      waName: "Full Name",
      waOrigin: "From",
      waDestination: "To",
      waType: "Shipment Type",
      waNote: "Note",
      directEyebrow: "Direct Contact",
      directHeading: "Call Now for an Instant Quote",
      directSubtitle:
        "We have been doing this since 1999. Contact us directly for any international shipment and get the best route and transit time immediately.",
      phoneLabel: "Phone & WhatsApp Line",
      callNowPrefix: "Call Now:",
      whatsappWrite: "Message on WhatsApp",
      addressesLabel: "Our Offices",
      viewOnMap: "View on Map",
      trustList: [
        "International shipping experience since 1999",
        "Shipping to Europe and worldwide destinations",
        "Fast quotes from single parcels to commercial freight",
      ],
    },
    footer: {
      tagline: "Reliable international shipping worldwide since 1999.",
      whatsappLine: "WhatsApp Line",
      bottomTagline: "International Road, Air & Sea Logistics",
    },
    floating: {
      groupLabel: "Quick contact buttons",
      call: "Call",
      callAriaPrefix: "Call Now:",
      whatsapp: "WhatsApp",
      whatsappAria: "Send a message on WhatsApp",
    },
    defaultWhatsAppMessage:
      "Hello, I would like information and a price quote for international shipping.",
  },

  ru: {
    metaTitle:
      "Zero Kargo Transport Logistics | Международная доставка грузов и посылок",
    nav: {
      services: "Услуги",
      howItWorks: "Как это работает",
      contact: "Контакты",
      callPrefix: "Звонок:",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      languageLabel: "Выбор языка",
    },
    hero: {
      badgePrimary: "В логистике с 1999 года",
      badgeSecondary: "Надёжная доставка по миру",
      headline: "Международная доставка — куда угодно и любым способом.",
      subtitle:
        "Быстрая, надёжная и удобная международная доставка авто-, авиа- и морским транспортом в Европу и по всему миру. От одной посылки до коммерческих грузов — работаем для вас с 1999 года.",
      whatsappCta: "Узнать цену в WhatsApp",
      callCtaPrefix: "Позвонить:",
      trustBadges: [
        "Доставка по всему миру",
        "От двери до двери",
        "Частным и юрлицам",
      ],
      imageAlt:
        "Международные авиа- и автоперевозки Zero Kargo Transport Logistics",
    },
    services: {
      eyebrow: "Наши услуги",
      heading: "Чёткие решения для любых международных маршрутов",
      subtitle:
        "Мы занимаемся международными перевозками с 1999 года. Бережно доставляем всё — от документов до коммерческих партий.",
      askPrice: "Узнать цену в WhatsApp",
      items: [
        {
          title: "Международные отправки",
          description:
            "Доставка от двери до двери в Европу и любую точку мира без лишних сложностей.",
          tag: "По всему миру",
          imageAlt: "Погрузка международного грузового самолёта",
          whatsappPrompt:
            "Здравствуйте, хочу узнать стоимость и условия международной доставки.",
        },
        {
          title: "Авто-, авиа- и морские перевозки",
          description:
            "От срочной авиадоставки до экономичных автоперевозок и сборных грузов — подберём лучший вариант.",
          tag: "Мультимодально",
          imageAlt: "Контейнерный порт и мультимодальные перевозки",
          whatsappPrompt:
            "Здравствуйте, интересует расчёт международной авто-, авиа- или морской доставки.",
        },
        {
          title: "Грузы любого размера",
          description:
            "Бережная перевозка документов, посылок, личных вещей и коммерческих грузов.",
          tag: "От посылки до паллеты",
          imageAlt: "Аккуратно упакованные коробки, документы и паллеты",
          whatsappPrompt:
            "Здравствуйте, помогите подобрать оптимальный способ и стоимость доставки моего груза.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Как это работает",
      heading: "Отправка за 3 простых шага",
      subtitle:
        "Никакой лишней бюрократии. Просто свяжитесь с нами — остальное мы возьмём на себя благодаря нашему опыту с 1999 года.",
      steps: [
        {
          title: "1. Свяжитесь с нами",
          description:
            "Позвоните по телефону или напишите детали отправки в WhatsApp.",
        },
        {
          title: "2. Получите цену и маршрут",
          description:
            "Сразу предложим самый быстрый и выгодный вариант международной доставки.",
        },
        {
          title: "3. Надёжно доставим",
          description:
            "Примем груз и без проблем доставим его получателю точно в срок.",
        },
      ],
      assuranceStrong: "Работаем с 1999 года:",
      assuranceBody:
        "Доставляем международные грузы в обещанный срок, и вы всегда на связи напрямую с нами.",
      assuranceCta: "Рассчитать стоимость →",
    },
    contactSection: {
      eyebrow: "Быстрый расчёт и контакты",
      heading: "Получите расчёт прямо сейчас",
      subtitle:
        "Заполните данные и отправьте их в WhatsApp в один клик или позвоните нам.",
      formTitle: "Быстрый расчёт через WhatsApp",
      formSubtitle:
        "Ваши данные автоматически сформируются в готовое сообщение для WhatsApp.",
      nameLabel: "Имя и фамилия",
      namePlaceholder: "Напр. Иван Петров",
      originLabel: "Откуда (город / страна)",
      originPlaceholder: "Напр. Стамбул / Турция",
      destinationLabel: "Куда (город / страна)",
      destinationPlaceholder: "Напр. Берлин / Германия",
      shipmentTypeLabel: "Тип отправления",
      shipmentTypes: {
        parcel: "Посылка",
        document: "Документы",
        commercial: "Коммерч. груз",
        other: "Другое",
      },
      noteLabel: "Короткий комментарий",
      optionalTag: "(Необязательно)",
      notePlaceholder: "Примерный вес, количество мест или срочность...",
      validationError:
        "Пожалуйста, заполните Имя, Откуда и Куда.",
      submitButton: "Отправить в WhatsApp",
      preparedPrefix:
        "Сообщение готово. Если окно WhatsApp не открылось автоматически,",
      preparedLink: "нажмите здесь для отправки",
      preparedSuffix: ".",
      waIntro:
        "Здравствуйте, Zero Kargo! Хочу узнать стоимость и условия международной отправки.",
      waName: "Имя и фамилия",
      waOrigin: "Откуда",
      waDestination: "Куда",
      waType: "Тип отправления",
      waNote: "Комментарий",
      directEyebrow: "Прямая связь",
      directHeading: "Позвоните нам — рассчитаем сразу",
      directSubtitle:
        "Мы в логистике с 1999 года. Свяжитесь с нами напрямую по любым международным отправкам — сразу подскажем лучший маршрут и сроки.",
      phoneLabel: "Телефон и WhatsApp",
      callNowPrefix: "Позвонить:",
      whatsappWrite: "Написать в WhatsApp",
      addressesLabel: "Наши адреса",
      viewOnMap: "Открыть на карте",
      trustList: [
        "Опыт международных перевозок с 1999 года",
        "Отправка в Европу и по всему миру",
        "Быстрый расчёт — от одной посылки до коммерческих партий",
      ],
    },
    footer: {
      tagline: "Надёжные международные перевозки по всему миру с 1999 года.",
      whatsappLine: "Линия WhatsApp",
      bottomTagline: "Международные авто-, авиа- и морские перевозки",
    },
    floating: {
      groupLabel: "Кнопки быстрой связи",
      call: "Звонок",
      callAriaPrefix: "Позвонить:",
      whatsapp: "WhatsApp",
      whatsappAria: "Написать сообщение в WhatsApp",
    },
    defaultWhatsAppMessage:
      "Здравствуйте, хочу узнать стоимость и условия международной доставки.",
  },
};

const STORAGE_KEY = "zero-kargo-locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("tr");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "tr" || saved === "en" || saved === "ru") {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = TRANSLATIONS[locale].metaTitle;
  }, [locale]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  }

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, t: TRANSLATIONS[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
