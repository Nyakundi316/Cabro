import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { PaverMark, TikTokIcon } from "@/components/icons";
import { SERVICE_AREAS } from "@/lib/locations";
import { site, whatsappLink } from "@/site.config";

// Premium's paving visualiser lives on its own site; this one doesn't have a copy
const cameraAssistant = "https://www.premiumcabro.com/camera-assistant";

const linkGroups = [
  {
    title: "Cabro",
    links: [
      { label: "Cabro Blocks", href: "/products/cabro" },
      { label: "Prices & Calculator", href: "/cabro-blocks-prices-kenya" },
      { label: "60mm vs 80mm", href: "/guides/60mm-vs-80mm-cabro" },
      { label: "Installation", href: "/cabro-installation-nairobi" },
      { label: "Camera Assistant", href: cameraAssistant, external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Services", href: "/services" },
      { label: "Our Projects", href: "/projects" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const socialIcons: Record<string, (props: { className?: string }) => React.ReactNode> = {
  Instagram,
  Facebook,
  TikTok: TikTokIcon,
  LinkedIn: Linkedin,
};

const eyebrow = "text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase";

// Cache Components won't prerender a bare new Date(), so the year is read inside a cache entry
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-charcoal text-white">
      <div className="shell pt-14 md:pt-20">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-[-0.015em]"
            >
              <PaverMark className="h-[19px] w-[34px] text-rust" />
              {site.name}
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/55">
              Machine-made cabro blocks from our Kiambu yard, supplied and installed for homes, estates, commercial
              and industrial sites.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
            <div>
              <p className={eyebrow}>Call or WhatsApp</p>
              <a
                href={`tel:${site.phone.e164}`}
                className="mt-2 block font-display text-4xl font-extrabold tracking-[-0.03em] transition-colors hover:text-rust-light sm:text-5xl"
              >
                {site.phone.display}
              </a>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={whatsappLink("Hello Nairobi Cabros, I'd like a quotation for cabro paving.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-bold text-whatsapp-ink transition hover:brightness-95 focus-visible:ring-4 focus-visible:ring-whatsapp/35 focus-visible:outline-none"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              <Link
                href="/quote"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-rust px-5 text-sm font-bold text-white transition hover:bg-[#ad4527] focus-visible:ring-4 focus-visible:ring-rust/35 focus-visible:outline-none"
              >
                Free quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/10 pt-10 md:grid-cols-4">
          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className={eyebrow}>{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {"external" in link ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href={link.href} className="text-white/70 transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className={eyebrow}>Visit the yard</h3>
            <p className="mt-4 flex gap-2 text-[15px] leading-6 text-white/80">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-rust-light" aria-hidden="true" />
              {site.location.label}
            </p>
            <p className="mt-2.5 flex items-center gap-2 text-sm text-white/55">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              Mon–Sat, 8am–5pm
            </p>
            <a
              href={site.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rust-light hover:underline"
            >
              Get directions
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h3 className={eyebrow}>Follow</h3>
            <div className="mt-4 flex gap-2">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.07] text-white/70 transition-colors hover:bg-rust hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 flex items-center gap-2 text-sm wrap-anywhere text-white/60 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className={eyebrow}>We serve</span>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
              {SERVICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/locations/${area.slug}`}
                    className="text-white/65 underline-offset-4 transition-colors hover:text-rust-light hover:underline"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-white/40">
            &copy; <CopyrightYear /> {site.name}. All rights reserved.
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="shell -mb-[0.2em] font-display text-[clamp(2.5rem,13vw,11.1rem)] leading-[0.8] font-extrabold tracking-[-0.045em] whitespace-nowrap text-white/[0.06] select-none"
      >
        {site.name}
      </p>
    </footer>
  );
}
