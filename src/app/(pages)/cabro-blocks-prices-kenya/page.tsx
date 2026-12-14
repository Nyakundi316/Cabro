import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  MessageCircle,
  Layers,
  Truck,
  Shovel,
  Waves,
  Hammer,
  Boxes,
  ChevronDown,
} from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { CabroCalculator } from "@/components/cabro-calculator";
import { SITE, whatsappLink } from "@/lib/site";
import { breadcrumbList, faqPage } from "@/lib/schema";
import { PAVING_BLOCKS, PRICE_RANGE, kes } from "@/lib/price-list";

const pageTitle = "Cabro Blocks Prices in Kenya | Price per m² & Calculator";
const pageDescription = `Cabro blocks prices in Kenya per square metre: ordinary cabro from ${kes(PRICE_RANGE.from)} and 3D paving blocks from ${kes(PRICE_RANGE.threeDFrom)} per m². Enter your area in the calculator to price your project.`;

export const metadata: Metadata = {
  title: { absolute: `${pageTitle} | ${SITE.name}` },
  description: pageDescription,
  alternates: { canonical: "/cabro-blocks-prices-kenya" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/cabro-blocks-prices-kenya",
    images: [{ url: "/images/products/cabro/red-trihex-driveway-charcoal-bands.jpeg" }],
  },
};

const ordinaryPrices = PAVING_BLOCKS.filter((block) => block.family === "ordinary");

// The price list covers the blocks. These are the parts of a job it can't price for you
const beyondTheBlocks = [
  {
    icon: Truck,
    factor: "Transport distance",
    explain:
      "Cabro is heavy. Delivery from our Kiambu yard is priced by distance and tonnage, so a site in Ruiru costs less to reach than one across the country.",
  },
  {
    icon: Shovel,
    factor: "Site preparation",
    explain:
      "Soft ground, demolition of old surfaces, deep excavation or levelling of slopes all add to the installed cost before a single block is laid.",
  },
  {
    icon: Waves,
    factor: "Drainage & kerbs",
    explain:
      "Kerbstones, edge restraints and drainage channels are usually essential for a lasting job and are quoted per linear metre on top of the paving.",
  },
  {
    icon: Hammer,
    factor: "Supply-only vs installation",
    explain:
      "Buying blocks only is the cheapest entry point. Full installation adds base materials, compaction equipment and labour, but comes with a properly prepared foundation.",
  },
  {
    icon: Layers,
    factor: "Pattern & layout",
    explain:
      "Standard interlocking layouts are quickest to lay. Borders, medallions and multi-colour designs need more cutting and skilled labour.",
  },
  {
    icon: Boxes,
    factor: "Project size",
    explain:
      "Small areas carry proportionally more setup and transport cost than large ones, so the cost per square metre of a finished job falls as the area grows.",
  },
];

const priceFaqs = [
  {
    question: "Are these cabro prices per piece or per square metre?",
    answer:
      "Per square metre. Each price is for enough blocks to pave one square metre, so you can multiply it by your area directly, which is what the calculator does. The number of pieces in a square metre differs from shape to shape, so pricing by area is the fairest way to compare patterns.",
  },
  {
    question: "Do the prices include delivery and installation?",
    answer:
      "No, the price list covers the blocks. Delivery is priced by distance and load from our Kiambu yard, and installation adds excavation, base materials, compaction, kerbs and labour. Send your location and area and we will quote both.",
  },
  {
    question: "How much extra cabro should I order for cutting?",
    answer:
      "Blocks are cut to fit against kerbs, walls and drains, and some are lost. Around 5% extra covers most straight-edged areas. Curved layouts and 3D patterns need more cuts, so allow closer to 10%. The calculator can add either allowance for you.",
  },
  {
    question: "Is it cheaper to buy cabro blocks only and install myself?",
    answer:
      "Supply-only has a lower upfront cost, and we deliver to your site. But cabro performance depends heavily on base preparation and compaction: a poorly prepared base leads to sinking and shifting blocks. If you use your own fundi, make sure the base is properly compacted with edge restraints.",
  },
  {
    question: "What details should I share to get an accurate quote?",
    answer:
      "Your site location, the approximate area in square metres, what will drive on it (cars only, or lorries), and the block you picked. Photos of the site help. With that we can quote supply, delivery and installation without guesswork.",
  },
];

const crumbs = breadcrumbList([
  { name: "Home", path: "/" },
  { name: "Cabro Blocks Prices in Kenya", path: "/cabro-blocks-prices-kenya" },
]);

export default function CabroPricesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f3ece1] to-white">
      <JsonLd data={crumbs} />
      <JsonLd data={faqPage(priceFaqs)} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* HEADER */}
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#3d4246]">
              <span className="h-2 w-2 rounded-full bg-rust" />
              Price list &amp; calculator
            </span>
            <h1 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
              Cabro blocks prices in Kenya,{" "}
              <span className="text-[#ad4527]">per square metre</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#3d4246] leading-relaxed">
              Every block we make, priced per m² straight from our catalogue. Measure your area, pick a block and
              the calculator does the maths. Then send the estimate to us and we&apos;ll add delivery or
              installation for your site.
            </p>
          </div>

          <div className="rounded-2xl border border-sand bg-white/70 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate">At a glance</p>
            <ul className="mt-3 divide-y divide-[#ede4d5] text-sm">
              {ordinaryPrices.map((block) => (
                <li key={block.id} className="flex items-baseline justify-between gap-4 py-2">
                  <span className="text-[#3d4246]">Ordinary cabro, {block.thicknessMm}mm</span>
                  <span className="font-semibold tabular-nums text-charcoal">{kes(block.pricePerM2)}</span>
                </li>
              ))}
              <li className="flex items-baseline justify-between gap-4 py-2">
                <span className="text-[#3d4246]">3D paving blocks, 60mm</span>
                <span className="font-semibold tabular-nums text-charcoal">
                  {kes(PRICE_RANGE.threeDFrom)}–{PRICE_RANGE.threeDTo.toLocaleString("en-KE")}
                </span>
              </li>
            </ul>
            <a
              href="#calculator"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ad4527] hover:underline"
            >
              Price your area
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* CALCULATOR */}
        <section
          id="calculator"
          aria-labelledby="calculator-heading"
          className="mt-12 scroll-mt-28 rounded-3xl border border-sand bg-[#fbf8f3] p-5 sm:p-8 lg:p-10"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
            <h2 id="calculator-heading" className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
              Cabro price calculator
            </h2>
            <p className="max-w-sm text-sm text-[#4f5356]">
              Prices are KES per m² for the blocks. Not sure of your area? Measure length and width in metres.
            </p>
          </div>
          <CabroCalculator />
        </section>

        {/* BEYOND THE BLOCK PRICE */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
              What the price list doesn&apos;t cover
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
              The calculator prices your blocks. A finished surface also depends on getting them to site and
              building what sits underneath. These are the parts we quote once we know your site.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {beyondTheBlocks.map((item) => (
              <div key={item.factor} className="rounded-2xl border border-sand bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rust/15">
                    <item.icon className="h-4.5 w-4.5 text-[#ad4527]" />
                  </span>
                  <h3 className="font-display text-base font-bold text-charcoal">{item.factor}</h3>
                </div>
                <p className="mt-3 text-sm text-[#3d4246] leading-relaxed">{item.explain}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PHOTO + CONTEXT */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-sand">
            <Image
              src="/images/products/cabro/red-trihex-driveway-charcoal-bands.jpeg"
              alt="Red trihex cabro driveway with charcoal bands installed by Nairobi Cabros"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
              Budget for the whole job, not just the blocks
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
              A common mistake is comparing block prices alone. The base preparation, kerbs and drainage are what
              make a cabro surface last, and skimping there means re-doing the work within a few seasons. When you
              compare quotes, check what each one includes: excavation, base material, compaction, edge restraints
              and sand filling.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                { label: "See our cabro patterns and colours", href: "/products/cabro" },
                { label: "Which thickness do you need? Read the guide", href: "/guides/60mm-vs-80mm-cabro" },
                { label: "How our installation teams work", href: "/cabro-installation-nairobi" },
                { label: "Explore cabro project applications", href: "/projects" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 font-medium text-[#3d4246] hover:text-[#ad4527]"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-rust transition-transform group-hover:translate-x-0.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
            Pricing questions we hear often
          </h2>
          <div className="mt-5 space-y-3">
            {priceFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-sand bg-white px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-semibold text-charcoal">
                  {faq.question}
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-wrap items-center gap-4 rounded-2xl bg-charcoal p-6 sm:p-8">
          <div className="mr-auto max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Turn your estimate into a full quotation
            </h2>
            <p className="mt-1 text-sm text-white/70">
              Send your location, area size and the block you picked. We&apos;ll add delivery, or price the full
              installation.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-rust px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Request a quotation
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappLink(
              "Hello Nairobi Cabros, I'd like a price quotation for cabro blocks. My location is ____ and the area is approximately ____ m2."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4 text-rust" />
            WhatsApp for pricing
          </a>
        </div>
      </div>
    </main>
  );
}
