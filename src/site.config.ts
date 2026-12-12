// Everything a customer needs to reach Nairobi Cabros lives here, so the
// placeholders can be swapped in one place before launch.
// TODO(details): replace the placeholder email.

export const site = {
  name: "Nairobi Cabros",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: {
    display: "0714 519 642",
    e164: "+254714519642",
  },
  // Same line as the phone. International format without the plus, as wa.me expects
  whatsapp: "254714519642",
  email: "hello@example.com",
  // The yard premiumcabro.com lists, with its Google Maps listing and that listing's pin
  location: {
    label: "Githunguri Road, Kiambu - Nairobi Region",
    street: "Githunguri Road",
    locality: "Kiambu",
    region: "Kiambu County",
    country: "KE",
    mapsUrl: "https://maps.app.goo.gl/AXyD3gdtu1Dsgeti6",
    geo: { latitude: -1.125326, longitude: 36.9330336 },
  },
  // Mon–Sat 8am–5pm, in schema.org's format
  openingHours: "Mo-Sa 08:00-17:00",
  socials: [
    { label: "IG", name: "Instagram", href: "https://www.instagram.com/premiumcabros" },
    { label: "FB", name: "Facebook", href: "https://facebook.com/premiumcabros.ke" },
    { label: "TT", name: "TikTok", href: "https://www.tiktok.com/@premiumcabro" },
    { label: "LN", name: "LinkedIn", href: "https://linkedin.com/company/premiumcabro" },
  ],
  // Only areas the business confirms it serves. Feeds the quote forms and area pages.
  // Same list premiumcabro.com states in its footer and contact page.
  areas: ["Nairobi", "Kiambu", "Ruiru", "Thika", "Juja", "Githunguri", "Limuru"] as string[],
} as const;

export const quoteNeeds = [
  "Supply and installation",
  "Cabro blocks only",
  "Something else",
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
