// The pages ported from premiumcabro.com read their details from a SITE object of this
// shape. It's built from site.config, so they and the rest of the site never disagree.
import { site, whatsappLink } from "@/site.config";

export { whatsappLink };

export const SITE = {
  url: site.url,
  name: site.name,
  relatedName: "Premium Concrete PM",
  tagline: "Cabro Blocks & Installation",

  phone: site.phone.e164,
  phoneDisplay: site.phone.display,
  whatsapp: site.whatsapp,
  whatsappUrl: `https://wa.me/${site.whatsapp}`,
  email: site.email,

  address: {
    street: site.location.street,
    locality: site.location.locality,
    region: site.location.region,
    country: site.location.country,
  },
  mapsUrl: site.location.mapsUrl,
  geo: site.location.geo,
  serviceAreas: site.areas,
  openingHours: site.openingHours,
  socialProfiles: site.socials.map((social) => social.href),
};

export function absoluteUrl(path: string) {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

// A page that sets its own openGraph drops the inherited app/opengraph-image.jpg, so those pages
// name it (or a product photo) explicitly. Same file, served at the same path.
export const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE.name}: cabro paving, laid properly.`,
};
