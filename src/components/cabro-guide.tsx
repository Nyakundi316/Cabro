import Link from "next/link";
import { ArrowRight, Car, Truck, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/site.config";

// Ported from premiumcabro.com's homepage, recoloured to this site's palette

const thicknessGuide = [
  {
    icon: Car,
    thickness: "60mm cabro",
    suits: "Homes and light vehicles",
    detail:
      "The standard choice for residential driveways, compounds, walkways and patios. Handles cars and light traffic comfortably, and comes in the widest range of colours and patterns.",
  },
  {
    icon: Truck,
    thickness: "80mm cabro",
    suits: "Trucks and heavy traffic",
    detail:
      "Thicker heavy-duty blocks for parking lots, estate access roads, petrol stations and industrial yards. Combined with a well-compacted base, 80mm blocks carry lorries and frequent turning traffic.",
  },
];

const guideLinks = [
  { label: "View 60mm and 80mm cabro blocks", href: "/products/cabro" },
  { label: "Read the full 60mm vs 80mm guide", href: "/guides/60mm-vs-80mm-cabro" },
  { label: "What affects cabro prices in Kenya", href: "/cabro-blocks-prices-kenya" },
  { label: "Cabro installation in Nairobi & Kiambu", href: "/cabro-installation-nairobi" },
  { label: "See completed cabro projects", href: "/projects" },
];

export function CabroGuide() {
  return (
    <section className="py-16 lg:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.2em] text-rust uppercase">Choosing your cabro</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
            60mm or 80mm — which cabro blocks do you need?
          </h2>
          <p className="mt-4 text-base leading-7 text-charcoal/75">
            We manufacture interlocking cabro paving blocks at our yard on Githunguri Road, Kiambu, then deliver and
            install them with our own teams. Most projects come down to one decision: 60mm blocks for homes and light
            vehicles, or 80mm blocks where trucks and heavy traffic pass.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate">
            We supply and install across {site.areas.join(", ")} and nearby areas — supply-only orders are also
            welcome.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm">
            {guideLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2 font-medium text-charcoal/85 transition-colors hover:text-rust"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-rust transition-transform group-hover:translate-x-0.5" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          {thicknessGuide.map((option) => (
            <div key={option.thickness} className="rounded-2xl border border-sand bg-sand/30 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rust/12">
                  <option.icon className="h-5 w-5 text-rust" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold">{option.thickness}</h3>
                  <p className="text-xs font-medium tracking-wide text-slate uppercase">{option.suits}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-charcoal/75">{option.detail}</p>
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-charcoal p-6">
            <p className="mr-auto text-sm font-medium text-white/80">
              Not sure which fits your project? Get free advice with your quotation.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-rust px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ad4527]"
            >
              Request a cabro quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink(
                `Hello ${site.name}, please advise me on 60mm vs 80mm cabro for my project and share a quotation.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
            >
              <MessageCircle className="h-4 w-4 text-rust" />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
