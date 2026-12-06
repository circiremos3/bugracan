export interface OfficeAddress {
  label: string;
  fullAddress: string;
  mapsHref: string;
}

export const CONTACT = {
  brandName: "ZERO KARGO",
  brandSubtitle: "TRANSPORT LOGISTICS",
  phoneDisplay: "+90 537 422 26 26",
  phoneHref: "tel:+905374222626",
  whatsappNumber: "905374222626",
  addresses: [
    {
      label: "Fatih",
      fullAddress: "Katip Kasım, Güvenlik Cd. No:1, 34000 Fatih/İstanbul",
      mapsHref:
        "https://www.google.com/maps/search/?api=1&query=Katip+Kas%C4%B1m%2C+G%C3%BCvenlik+Cd.+No%3A1%2C+34000+Fatih%2F%C4%B0stanbul",
    },
    {
      label: "Zeytinburnu",
      fullAddress: "Gökalp, 46. Sk. No:65, 34020 Zeytinburnu/İstanbul",
      mapsHref:
        "https://www.google.com/maps/search/?api=1&query=G%C3%B6kalp%2C+46.+Sk.+No%3A65%2C+34020+Zeytinburnu%2F%C4%B0stanbul",
    },
  ] satisfies readonly OfficeAddress[],
  defaultWhatsAppMessage:
    "Merhaba, yurt dışı kargo gönderimi hakkında bilgi ve fiyat almak istiyorum.",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || CONTACT.defaultWhatsAppMessage;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
