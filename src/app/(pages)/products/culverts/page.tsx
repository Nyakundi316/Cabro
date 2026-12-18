"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { whatsappLink } from "@/lib/site";
import {
  CheckCircle2,
  Ruler,
  Truck,
  Waves,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
  Boxes,
  MessageCircle,
  Construction,
} from "lucide-react";

// ── Brand tokens ──────────────────────────────────────────────────
// The light-section colours are theme variables, so they follow the dark-mode toggle.
// AMBER_DARK stays a hex: it takes alpha suffixes for the tints; text uses AMBER_TEXT.
const AMBER = "#c1502e";
const AMBER_DARK = "#ad4527";
const AMBER_TEXT = "var(--accent-deep)";
const DARK = "var(--ink)";
const DARK_SOFT = "#1f2326";
const MUTED = "var(--copy-muted)";
const LIGHT_BG = "var(--cream)";
const SURFACE = "var(--surface)";
const BORDER = "color-mix(in srgb, var(--ink) 9%, transparent)";

// ── Images ────────────────────────────────────────────────────────
const HERO_IMAGE = "/images/products/culverts/culvert-pipes-stacked-yard.jpeg";
const DETAIL_IMAGE = "/images/products/culverts/culvert-rings-production-stock-01.jpeg";
const STACKED_IMAGE = "/images/products/culverts/culverts.jpg";
const INSTALLATION_IMAGE = "/images/products/culverts/Culverts under the road.jpg";

const GALLERY_IMAGES = [
  { src: "/images/products/culverts/300mm culverts.jpg", label: "300mm Culverts" },
  { src: "/images/products/culverts/600mm culvert.jpg", label: "600mm Culvert" },
  { src: "/images/products/culverts/250mm culvers 3.jpg", label: "250mm Culverts" },
  { src: "/images/products/culverts/250mm culverts.jpg", label: "250mm Stacked" },
  { src: "/images/products/culverts/culvert1.jpeg", label: "Culvert Production" },
  { src: "/images/products/culverts/culvert2.jpeg", label: "Curing Yard" },
  { src: "/images/products/culverts/culvert3.jpeg", label: "Ready for Delivery" },
  { src: "/images/products/culverts/culvert4.jpeg", label: "Quality Inspection" },
  { src: "/images/products/culverts/culvert5.jpeg", label: "Reinforced Units" },
  { src: "/images/products/culverts/culvert-pipes-stacked-yard.jpeg", label: "Stacked Culvert Pipes" },
  { src: "/images/products/culverts/culvert-pipes-invert-blocks.jpeg", label: "Culverts & Invert Blocks" },
  { src: "/images/products/culverts/culvert-production-yard-wide.jpeg", label: "Production Yard" },
  { src: "/images/products/culverts/culvert-pipes-stockyard.jpeg", label: "Ready Stock" },
  { src: "/images/products/culverts/culvert-yard-workers.jpeg", label: "Yard Operations" },
  { src: "/images/products/culverts/culvert-pipes-moulds.jpeg", label: "Casting Moulds" },
  { src: "/images/products/culverts/culvert-pipes-steel-moulds.jpeg", label: "Fresh from the Mould" },
  { src: "/images/products/culverts/culvert-rings-production-stock-01.jpeg", label: "Culvert Rings in Production Stock" },
  { src: "/images/products/culverts/culvert-rings-production-stock-02.jpeg", label: "Cured Culvert Rings Ready for Orders" },
];

// ── Sizes ─────────────────────────────────────────────────────────
const CULVERT_SIZES = [
  {
    size: "300mm",
    title: "Small Drainage Culvert",
    desc: "Good for lighter drainage channels, smaller residential access points, and compact water-flow paths.",
    use: "Light drainage",
  },
  {
    size: "450mm",
    title: "Medium Drainage Culvert",
    desc: "A balanced option for farm roads, compound entries, moderate drainage lines, and everyday site access.",
    use: "General projects",
  },
  {
    size: "600mm",
    title: "Large Drainage Culvert",
    desc: "Designed for stronger drainage demand, road crossings, and projects needing higher water passage capacity.",
    use: "Heavier flow",
  },
];

// ── Animation variants ────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -22 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

// ── Page styles (fonts come from the site theme, like every other page) ──
const FONT_STYLE = `
  .culvert-display { font-family: var(--font-display); }
  .culvert-body { font-family: var(--font-sans); }

  .section-shell {
    position: relative;
  }

  .amber-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: 1px solid ${AMBER_DARK}2A;
    color: ${AMBER_TEXT};
    background: linear-gradient(180deg, ${AMBER_DARK}12 0%, ${AMBER_DARK}08 100%);
    border-radius: 999px;
    padding: 7px 14px;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    font-family: var(--font-sans);
  }

  .btn-amber-solid {
    background: linear-gradient(135deg, ${AMBER_DARK} 0%, ${AMBER} 100%);
    color: #1f2326;
    border-radius: 14px;
    transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 14px 24px;
    font-size: 0.92rem;
    font-weight: 700;
    font-family: var(--font-sans);
    box-shadow: 0 10px 24px rgba(184,134,11,0.24);
  }

  .btn-amber-solid:hover {
    transform: translateY(-2px);
    filter: brightness(1.02);
  }

  .btn-dark-outline {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.14);
    color: #fff;
    border-radius: 14px;
    transition: background 0.2s ease, transform 0.2s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 14px 24px;
    font-size: 0.92rem;
    font-weight: 600;
    font-family: var(--font-sans);
    backdrop-filter: blur(10px);
  }

  .btn-dark-outline:hover {
    background: rgba(255,255,255,0.09);
    transform: translateY(-2px);
  }

  .btn-light-outline {
    background: transparent;
    border: 1px solid ${BORDER};
    color: ${DARK};
    border-radius: 14px;
    transition: background 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 13px 22px;
    font-size: 0.92rem;
    font-weight: 700;
    font-family: var(--font-sans);
  }

  .btn-light-outline:hover {
    background: ${LIGHT_BG};
    transform: translateY(-2px);
    border-color: color-mix(in srgb, var(--ink) 15%, transparent);
  }

  .light-card {
    background: ${SURFACE};
    border: 1px solid ${BORDER};
    border-radius: 24px;
    box-shadow: 0 14px 40px rgba(15,23,42,0.06);
  }

  .soft-panel {
    background: linear-gradient(180deg, ${SURFACE} 0%, ${LIGHT_BG} 100%);
    border: 1px solid ${BORDER};
    border-radius: 24px;
    box-shadow: 0 16px 40px rgba(15,23,42,0.05);
  }

  .size-card {
    position: relative;
    overflow: hidden;
    border-radius: 24px;
    border: 1px solid ${BORDER};
    background: linear-gradient(180deg, ${SURFACE} 0%, ${LIGHT_BG} 100%);
    box-shadow: 0 14px 38px rgba(15,23,42,0.06);
  }

  .size-card::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top right, ${AMBER_DARK}14, transparent 32%);
    pointer-events: none;
  }

  .number-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 70px;
    height: 70px;
    border-radius: 18px;
    background: linear-gradient(135deg, ${AMBER_DARK} 0%, ${AMBER} 100%);
    color: ${DARK};
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 800;
    box-shadow: 0 12px 26px rgba(184,134,11,0.25);
  }

  .spec-strip {
    background: linear-gradient(90deg, rgba(184,134,11,0.08), rgba(184,134,11,0.02));
    border: 1px solid ${AMBER_DARK}20;
    color: ${DARK};
    border-radius: 16px;
    padding: 14px 16px;
  }

  .image-frame {
    position: relative;
    overflow: hidden;
    border-radius: 28px;
    border: 1px solid ${BORDER};
    box-shadow: 0 22px 50px rgba(15,23,42,0.12);
  }
`;

// ── Reusable section tag ──────────────────────────────────────────
function SectionTag({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div
        className="h-px w-10"
        style={{
          background: dark
            ? `linear-gradient(90deg, ${AMBER}, transparent)`
            : `linear-gradient(90deg, ${AMBER_DARK}, transparent)`,
        }}
      />
      <span
        className="culvert-body text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase"
        style={{ color: dark ? AMBER : AMBER_TEXT }}
      >
        {children}
      </span>
    </div>
  );
}

// ── HERO ──────────────────────────────────────────────────────────
// A pipe seen end-on: dark bore, pale lip, concrete wall
const PIPE_END =
  "radial-gradient(circle closest-side, #34383b 0 67%, #8c8981 68%, #dcd8ce 71% 77%, #c2beb4 86%, #a29e95 100%)";

function Hero() {
  return (
    <section className="border-b border-sand bg-linen">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16 lg:px-8 lg:pb-20">
        <div className="flex flex-col">
          <nav aria-label="Breadcrumb" className="text-sm text-slate">
            <Link href="/products" className="transition hover:text-ink">
              Products
            </Link>
            <span aria-hidden className="mx-2 text-ink/30">/</span>
            <span aria-current="page" className="font-medium text-ink">
              Culverts
            </span>
          </nav>

          <h1 className="font-display mt-6 text-[2.5rem] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
            Reinforced concrete culverts,{" "}
            <span className="text-accent-deep">cast at our Kiambu yard</span>
          </h1>

          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-copy sm:text-lg">
            Precast culvert pipes for stormwater drains, road crossings and driveway entrances. Tell us the
            diameter, how many pieces and where the site is, and we&apos;ll quote supply and delivery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/quote?product=culverts"
              className="group inline-flex items-center gap-2 rounded-full bg-rust px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rust/20 transition hover:bg-[#ad4527]"
            >
              Get a culvert quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={whatsappLink(
                "Hello Nairobi Cabros, I'm looking at your concrete culverts. Please share the sizes in stock and a price for ___ pieces of ___mm, delivered to ____."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-surface/60 px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-ink/40 hover:bg-surface"
            >
              <MessageCircle className="h-4 w-4 text-[#1a9e4b]" />
              Check stock on WhatsApp
            </a>
          </div>

          {/* Sits at the foot of the column on desktop, level with the bottom of the photo */}
          <div className="mt-12 lg:mt-auto lg:pt-12">
            <div className="flex items-baseline justify-between gap-4 border-t border-ink/10 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate">
                Diameters, drawn to scale
              </p>
              <a href="#sizes" className="text-sm font-semibold text-accent-deep hover:underline">
                Compare sizes
              </a>
            </div>
            <ul className="mt-5 flex items-end gap-5 sm:gap-10">
              {CULVERT_SIZES.map((item, i) => (
                <li key={item.size}>
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 17, delay: 0.3 + i * 0.12 }}
                    className="block size-[calc(var(--mm)*0.15px)] rounded-full shadow-[0_8px_14px_-8px_rgba(31,35,38,0.55)] sm:size-[calc(var(--mm)*0.19px)]"
                    style={{ "--mm": Number.parseInt(item.size, 10), background: PIPE_END } as CSSProperties}
                  />
                  <p className="font-display mt-3 text-base font-bold text-ink">{item.size}</p>
                  <p className="text-xs text-slate">{item.use}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative">
          <motion.div
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]"
          >
            <Image
              src={HERO_IMAGE}
              alt="Rows of precast concrete culvert pipes in stock at the Nairobi Cabros yard"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-[center_68%]"
            />
            <span className="absolute bottom-4 right-4 rounded-full bg-charcoal/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
              Ready stock, Kiambu yard
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
            className="absolute -left-10 bottom-12 hidden w-36 overflow-hidden rounded-2xl border-4 border-linen shadow-xl lg:block xl:-left-10 xl:w-44"
          >
            <div className="relative aspect-square">
              <Image
                src={DETAIL_IMAGE}
                alt="Close-up of the joint end of a precast culvert pipe"
                fill
                sizes="176px"
                className="object-cover object-[center_78%]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── OVERVIEW ──────────────────────────────────────────────────────
function ProductOverview() {
  const points = [
    "Suitable for stormwater and drainage channels",
    "Reinforced for stronger long-term use",
    "Clean finish for easier handling and placement",
    "Practical sizes for common site requirements",
  ];

  return (
    <section className="section-shell py-16 sm:py-20 lg:py-24" style={{ background: LIGHT_BG }}>
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <div className="image-frame">
              <div className="relative h-[300px] sm:h-[380px] lg:h-[460px]">
                <Image
                  src={STACKED_IMAGE}
                  alt="Stacked reinforced concrete culverts"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div variants={fadeUp}>
              <SectionTag>Product Overview</SectionTag>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display culvert-display font-extrabold leading-[1.06]"
              style={{
                fontSize: "clamp(1.9rem, 3.6vw, 3rem)",
                letterSpacing: "-0.02em",
                color: DARK,
              }}
            >
              Made for drainage performance,
              <br />
              <span style={{ color: AMBER_TEXT }}>site access and durable installation</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="culvert-body mt-5 text-sm sm:text-base leading-relaxed max-w-[56ch]"
              style={{ color: MUTED }}
            >
              These culverts are built for residential, commercial, agricultural,
              and infrastructure works where controlled water movement and reliable
              structural support are needed beneath roads, entrances, and drainage lines.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 grid gap-3 sm:grid-cols-2"
            >
              {points.map((item) => (
                <div key={item} className="light-card p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: `${AMBER_DARK}16`,
                        color: AMBER_TEXT,
                      }}
                    >
                      <CheckCircle2 size={16} />
                    </div>
                    <p
                      className="culvert-body text-sm leading-relaxed"
                      style={{ color: MUTED }}
                    >
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-7">
              <Link href="/contact" className="btn-light-outline">
                Talk to Us About Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── AVAILABLE SIZES ───────────────────────────────────────────────
function AvailableSizes() {
  return (
    <section id="sizes" className="scroll-mt-28 py-16 sm:py-20 lg:py-24" style={{ background: SURFACE }}>
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={fadeUp}>
            <SectionTag>Available Sizes</SectionTag>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10"
          >
            <div className="max-w-2xl">
              <h2
                className="font-display culvert-display font-extrabold leading-[1.06]"
                style={{
                  fontSize: "clamp(1.9rem, 3.6vw, 3rem)",
                  letterSpacing: "-0.02em",
                  color: DARK,
                }}
              >
                Sizes currently
                <br />
                <span style={{ color: AMBER_TEXT }}>ready for supply</span>
              </h2>
            </div>

            <p
              className="culvert-body text-sm sm:text-base max-w-[34rem] leading-relaxed"
              style={{ color: MUTED }}
            >
              Choose the culvert size based on drainage demand, site conditions,
              and the level of access or crossing support your project requires.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {CULVERT_SIZES.map((item) => (
              <motion.div key={item.size} variants={fadeUp} className="size-card p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="number-badge">{item.size.replace("mm", "")}</div>
                  <span className="amber-chip">
                    <Boxes size={14} />
                    {item.use}
                  </span>
                </div>

                <h3
                  className="font-display culvert-display font-bold mt-6"
                  style={{
                    fontSize: "clamp(1.2rem, 2vw, 1.45rem)",
                    color: DARK,
                    lineHeight: 1,
                  }}
                >
                  {item.title}
                </h3>

                <p
                  className="culvert-body mt-3 text-sm leading-relaxed"
                  style={{ color: MUTED }}
                >
                  {item.desc}
                </p>

                <div
                  className="mt-6 pt-5 flex items-center justify-between border-t"
                  style={{ borderColor: BORDER }}
                >
                  <p
                    className="culvert-body text-xs uppercase tracking-[0.18em] font-semibold"
                    style={{ color: MUTED }}
                  >
                    Diameter
                  </p>
                  <p className="culvert-display text-2xl font-bold" style={{ color: AMBER_TEXT }}>
                    {item.size}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── PHOTO GALLERY ────────────────────────────────────────────────
function PhotoGallery() {
  return (
    <section id="product-gallery" className="py-16 sm:py-20 lg:py-24" style={{ background: LIGHT_BG }}>
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div variants={fadeUp}>
            <SectionTag>From Our Yard</SectionTag>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-display culvert-display font-extrabold leading-[1.06] mb-10"
            style={{
              fontSize: "clamp(1.8rem, 3.3vw, 2.6rem)",
              letterSpacing: "-0.02em",
              color: DARK,
            }}
          >
            See our culverts <span style={{ color: AMBER_TEXT }}>up close</span>
          </motion.h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {GALLERY_IMAGES.map((img) => (
              <motion.div
                key={img.src}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl border border-black/5 shadow-sm"
              >
                <div className="relative aspect-square">
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <p className="absolute bottom-2 left-2 right-2 text-[11px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity truncate">
                    {img.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── USE CASES / INSTALLATION ──────────────────────────────────────
function InstallationAndUse() {
  const uses = [
    {
      icon: <Waves size={17} />,
      title: "Stormwater drainage",
      desc: "Allows water to move through site drainage channels, road edges, and runoff pathways with better control.",
    },
    {
      icon: <Truck size={17} />,
      title: "Driveway and road crossings",
      desc: "Installed beneath access points so vehicles can pass above while water continues flowing below.",
    },
    {
      icon: <Construction size={17} />,
      title: "Compound and project entrances",
      desc: "Useful in developments, farm access points, residential compounds, and construction-related site works.",
    },
    {
      icon: <Ruler size={17} />,
      title: "Correct size planning",
      desc: "The right culvert depends on expected flow volume, project layout, and the loading conditions at the crossing point.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24" style={{ background: LIGHT_BG }}>
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-5"
          >
            <div className="image-frame">
              <div className="relative h-[310px] sm:h-[400px] lg:h-[500px]">
                <Image
                  src={INSTALLATION_IMAGE}
                  alt="Concrete culvert installed for drainage under access road"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="soft-panel p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div
                  className="h-12 w-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: `${AMBER_DARK}16`, color: AMBER_TEXT }}
                >
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3
                    className="font-display culvert-display text-2xl font-bold leading-tight"
                    style={{ color: DARK }}
                  >
                    Built for dependable field use
                  </h3>
                  <p
                    className="culvert-body mt-2 text-sm leading-relaxed"
                    style={{ color: MUTED }}
                  >
                    Reinforced concrete helps maintain durability and stability in
                    drainage and crossing installations across different project environments.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div variants={fadeUp}>
              <SectionTag>Installation & Use</SectionTag>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display culvert-display font-extrabold leading-[1.06]"
              style={{
                fontSize: "clamp(1.9rem, 3.6vw, 3rem)",
                letterSpacing: "-0.02em",
                color: DARK,
              }}
            >
              Where these culverts
              <br />
              <span style={{ color: AMBER_TEXT }}>work best in practice</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="culvert-body mt-5 text-sm sm:text-base leading-relaxed max-w-[55ch]"
              style={{ color: MUTED }}
            >
              From under-road drainage to entrance crossings and project water
              management, these culverts are designed for use cases where water flow
              and site access must work together safely and efficiently.
            </motion.p>

            <div className="mt-8 space-y-4">
              {uses.map((item) => (
                <motion.div key={item.title} variants={fadeUp} className="light-card p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className="h-11 w-11 rounded-2xl flex items-center justify-center text-white shrink-0"
                      style={{ background: AMBER_DARK }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h3
                        className="font-display culvert-display text-xl font-bold leading-tight"
                        style={{ color: DARK }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="culvert-body mt-2 text-sm leading-relaxed"
                        style={{ color: MUTED }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────
function CTA() {
  return (
    <section data-tone="dark" style={{ background: DARK_SOFT }} className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative overflow-hidden rounded-[28px] p-7 sm:p-10 lg:p-12"
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
          }}
        >
          <div
            className="absolute top-0 left-0 w-[420px] h-[220px] pointer-events-none"
            style={{
              background: `radial-gradient(circle at 0% 0%, rgba(255,191,0,0.14) 0%, transparent 70%)`,
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-[320px] h-[180px] pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 100% 100%, rgba(255,255,255,0.06) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <SectionTag dark>Ready to Order?</SectionTag>

              <h2
                className="font-display culvert-display text-white font-extrabold leading-[1.06]"
                style={{
                  fontSize: "clamp(1.9rem, 3.6vw, 3rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                Request pricing for
                <br />
                <span style={{ color: AMBER }}>300mm, 450mm and 600mm culverts</span>
              </h2>

              <p
                className="culvert-body mt-4 text-sm sm:text-base leading-relaxed max-w-[56ch]"
                style={{ color: "rgba(255,255,255,0.62)" }}
              >
                Talk to us about quantities, recommended sizing, delivery options,
                and the best culvert fit for your road, drainage, or access project.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link href="/contact" className="btn-amber-solid">
                <MessageSquare className="w-4 h-4" />
                Request a Quote
              </Link>

              <Link href="/products" className="btn-dark-outline">
                View More Products
                <ArrowRight className="w-4 h-4" style={{ color: AMBER }} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── PAGE ──────────────────────────────────────────────────────────
export default function CulvertPage() {
  return (
    <MotionConfig reducedMotion="user">
    <main className="overflow-x-hidden antialiased bg-surface">
      <style>{FONT_STYLE}</style>
      <Hero />
      <ProductOverview />
      <AvailableSizes />
      <PhotoGallery />
      <InstallationAndUse />
      <CTA />
    </main>
    </MotionConfig>
  );
}
