import Link from "next/link";
import { Camera, Mail, MapPin, Phone } from "lucide-react";
import { PaverMark } from "@/components/icons";
import { site } from "@/site.config";

// Ported from premiumcabro.com, recoloured. The logo slot keeps this site's mark, as in the navbar.

// Premium's paving visualiser lives on its own site; this one doesn't have a copy
const cameraAssistant = "https://www.premiumcabro.com/camera-assistant";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Camera Assistant", href: cameraAssistant },
  { label: "Cabro Blocks", href: "/products/cabro" },
  { label: "Cabro Prices Guide", href: "/cabro-blocks-prices-kenya" },
  { label: "Installation", href: "/cabro-installation-nairobi" },
  { label: "60mm vs 80mm Guide", href: "/guides/60mm-vs-80mm-cabro" },
  { label: "All Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Nairobi Service Area", href: "/locations/nairobi" },
  { label: "Kiambu Service Area", href: "/locations/kiambu" },
  { label: "Our Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Get a Quote", href: "/quote" },
];

const contactCard =
  "flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3.5 transition hover:bg-white/[0.06]";

// Cache Components won't prerender a bare new Date(), so the year is read inside a cache entry
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  const contacts = [
    { icon: Mail, title: "Email", detail: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, title: "Location", detail: site.location.label, href: site.location.mapsUrl, external: true },
    { icon: Phone, title: "Phone", detail: site.phone.display, href: `tel:${site.phone.e164}` },
  ];

  return (
    <footer className="bg-charcoal text-white">
      <div className="shell py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-[-0.015em]"
            >
              <PaverMark className="h-[19px] w-[34px] text-rust" />
              {site.name}
            </Link>

            <p className="mt-4 max-w-md text-sm leading-6 text-white/60">
              Built to last — our premium cabro blocks deliver superior strength, neat finishes and long-term value for
              residential, commercial and industrial projects across Kenya.
            </p>

            <a
              href={cameraAssistant}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-rust px-5 text-sm font-bold text-white transition hover:bg-[#ad4527] focus-visible:ring-4 focus-visible:ring-rust/35 focus-visible:outline-none"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Try Camera Assistant
            </a>

            <div className="mt-5 flex items-center gap-3">
              <span className="text-[10px] tracking-[0.18em] text-white/40 uppercase">Follow us</span>
              <div className="flex gap-2">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[11px] text-white/65 transition-colors hover:border-rust-light hover:text-rust-light"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white/80">Quick links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/55 transition-colors hover:text-rust-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="mb-4 text-sm font-semibold text-white/80">Contact</h3>
            {contacts.map(({ icon: Icon, title, detail, href, external }) => (
              <a
                key={title}
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className={contactCard}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/8">
                  <Icon className="h-4 w-4 text-white/65" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/80">{title}</p>
                  {/* wraps at spaces, and only splits a long email when it has to */}
                  <p className="mt-0.5 text-xs wrap-anywhere text-white/50">{detail}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <p>Quality cabro solutions for driveways, compounds, parking areas and industrial yards.</p>
        </div>
      </div>
    </footer>
  );
}
