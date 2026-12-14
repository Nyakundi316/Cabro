"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  Ruler,
  Grid3X3,
  Truck,
  Hammer,
  MessageCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Images,
  Play,
  Calculator,
} from "lucide-react";
import { CabroCalculator } from "@/components/cabro-calculator";
import { CABRO_FAQS } from "@/lib/cabro-faqs";
import { PRICE_RANGE, kes } from "@/lib/price-list";
import { whatsappLink } from "@/lib/site";

/* ------------ TYPES ------------ */

type Filter = "all" | "60mm" | "80mm";

type CabroProduct = {
  id: string;
  name: string;
  pattern: string;
  thickness: "60mm" | "80mm";
  colorMix: string;
  image: string;
  bestFor: string;
  strength: string;
  surface: string;
};

/* ------------ BRAND ------------ */

const BRAND_GOLD = "#c1502e";
const BRAND_GOLD_DARK = "#ad4527";

/* ------------ YARD STOCK: one card per cabro type ------------ */

type YardMedia = { kind: "photo" | "clip"; src: string; caption: string };

type YardType = {
  id: string;
  name: string;
  pitch: string;
  colours: string[];
  media: YardMedia[]; // first photo is the card cover
};

const SWATCH: Record<string, string> = {
  Red: "#b4493a",
  Charcoal: "#3a3d40",
  Cream: "#e3cf9c",
  Grey: "#a9a9a4",
};

const photo = (file: string, caption: string): YardMedia => ({
  kind: "photo",
  src: `/images/products/cabro/${file}.jpeg`,
  caption,
});

const clip = (file: string, caption: string): YardMedia => ({
  kind: "clip",
  src: `/videos/${file}.mp4`,
  caption,
});

// Only the sharp, well-lit shots made it in. Weathered stacks, overcast days and cluttered frames were left out
const YARD_STOCK: YardType[] = [
  {
    id: "unipaver",
    name: "Unipaver",
    pitch: "Zigzag interlock for driveways, estate roads and busy yards.",
    colours: ["Red", "Charcoal", "Cream"],
    media: [
      photo("red-unipaver-cabro-stock-02", "Red unipaver stacks, with charcoal stock behind"),
      photo("red-unipaver-cabro-closeup", "Close-up of the red unipaver face and zigzag edge"),
      photo("red-unipaver-cabro-stock-01", "Red unipaver cabro stacked in bulk, ready to load"),
      clip("red-unipaver-yard-walkthrough-01", "Walking the red unipaver rows"),
      clip("red-unipaver-yard-walkthrough-02", "Red unipaver stack up close"),
      clip("red-unipaver-yard-walkthrough-03", "Fresh red unipaver stock"),
    ],
  },
  {
    id: "rectangular",
    name: "Rectangular (Brick)",
    pitch: "Clean, classic lines for walkways, verandas and driveways.",
    colours: ["Grey", "Charcoal"],
    media: [
      photo("rectangular-cabro-curing-yard-01", "Rectangular cabro curing in rows across the yard"),
      photo("rectangular-cabro-stock-06", "Grey rectangular cabro stacked in alternating courses"),
      photo("rectangular-cabro-stock-09", "Rectangular cabro stacks ready for delivery"),
      photo("rectangular-cabro-stock-04", "Charcoal rectangular cabro stocked in bulk"),
    ],
  },
  {
    id: "flower",
    name: "Flower Pattern",
    pitch: "Charcoal pieces locked around a red centre: a feature for any compound.",
    colours: ["Charcoal", "Red"],
    media: [
      photo("flower-pattern-cabro-charcoal-red-01", "Flower-pattern cabro: charcoal pieces locked around a red centre"),
      photo("flower-pattern-cabro-charcoal-red-03", "Flower-pattern sample laid out in the yard"),
    ],
  },
  {
    id: "hexagon",
    name: "Hexagon",
    pitch: "Star-face hexagons for patios, compounds and garden areas.",
    colours: ["Grey", "Charcoal"],
    media: [
      photo("grey-hexagon-star-cabro-stack", "Grey hexagon cabro with a star-pattern face"),
      photo("mixed-cabro-stockpile-02", "Charcoal hexagon cabro stacked in the yard"),
    ],
  },
  {
    id: "dumble",
    name: "Dumble",
    pitch: "Rounded interlock for walkways, compounds and school yards.",
    colours: ["Cream", "Red"],
    media: [
      photo("mixed-cabro-stockpile-03", "Cream dumble stacked beside red and charcoal cabro"),
      photo("mixed-cabro-stockpile-01", "Cream dumble stock among other patterns in the yard"),
    ],
  },
];

/* ------------ DATA: YOUR ACTUAL BLOCKS ------------ */

const cabroProducts: CabroProduct[] = [
  {
    id: "brick-60",
    name: "Brick Paver",
    pattern: "Brick",
    thickness: "60mm",
    colorMix: "Red / Natural / Charcoal",
    image: "/images/classic interlock.jpeg",
    bestFor: "Walkways, verandas, residential driveways & parking bays.",
    strength: "Machine vibro-compacted, suitable for light vehicle traffic.",
    surface: "Straight edges, very neat brick layouts.",
  },
  {
    id: "cross-dumble-60",
    name: "Cross Dumble",
    pattern: "Cross Dumble",
    thickness: "60mm",
    colorMix: "Red / Natural",
    image: "/images/dumble1.jpeg",
    bestFor: "Courtyards, compounds and decorative car parks.",
    strength: "Standard duty interlock with good stability.",
    surface: "Curved cross profile for a soft decorative look.",
  },
  {
    id: "cube-60",
    name: "Cube Paver",
    pattern: "Cube",
    thickness: "60mm",
    colorMix: "Red / Charcoal / Grey",
    image: "/images/cube.jpeg",
    bestFor: "Plazas, garden paths and outdoor seating areas.",
    strength: "Standard residential duty.",
    surface: "Simple square faces – flexible design patterns.",
  },
  {
    id: "dumble-60",
    name: "Dumble",
    pattern: "Dumble",
    thickness: "60mm",
    colorMix: "Grey / Natural",
    image: "/images/Behaton.jpg",
    bestFor: "Walkways, compounds, school yards.",
    strength: "Residential duty with interlocking sides.",
    surface: "Soft double-headed dumbbell profile.",
  },
  {
    id: "fan-60",
    name: "Fan Paver",
    pattern: "Fan",
    thickness: "60mm",
    colorMix: "Red / Natural",
    image: "/images/fan.jpeg",
    bestFor: "Curved paths, entrances and courtyards.",
    strength: "Designed for pedestrian and light vehicle areas.",
    surface: "Fan shape – perfect for circles and curved layouts.",
  },
  {
    id: "hexagon-60",
    name: "Hexagon",
    pattern: "Hexagon",
    thickness: "60mm",
    colorMix: "Yellow / Natural / Charcoal",
    image: "/images/GREY hexagon.jpg",
    bestFor: "Playgrounds, compounds and decorative zones.",
    strength: "Standard duty interlocking hexagon design.",
    surface: "Geometric six-sided pattern with strong visual effect.",
  },
  {
    id: "mirror-60",
    name: "Mirror",
    pattern: "Mirror",
    thickness: "60mm",
    colorMix: "Red / Grey / Charcoal",
    image: "/images/red-brown mirror.jpg",
    bestFor: "Estates, malls and premium driveways.",
    strength: "Residential duty with decorative layout.",
    surface: "Symmetrical mirrored lobes for a patterned effect.",
  },
  {
    id: "round-dumble-60",
    name: "Round Dumble",
    pattern: "Round Dumble",
    thickness: "60mm",
    colorMix: "Grey / Natural",
    image: "/images/round-dumble.jpeg",
    bestFor: "Compounds, garden paths and feature areas.",
    strength: "Standard duty with curved interlocking edges.",
    surface: "Rounded profile that creates flowing designs.",
  },
  {
    id: "square-60",
    name: "Square Paver",
    pattern: "Square",
    thickness: "60mm",
    colorMix: "Yellow / Grey / Charcoal",
    image: "/images/square.jpg",
    bestFor: "Car parks, verandas, service yards.",
    strength: "Standard duty, easy to lay in grids.",
    surface: "Clean square modules with straight joints.",
  },
  {
    id: "trihex-broad-80",
    name: "Trihex Broad",
    pattern: "Trihex Broad",
    thickness: "80mm",
    colorMix: "Grey / Charcoal",
    image: "/images/Trihex-Charcoal.jpg",
    bestFor: "Estate access roads, loading bays, truck yards.",
    strength: "Heavy-duty 80mm suitable for frequent trucks.",
    surface: "Broad trihex profile for strong load distribution.",
  },
  {
    id: "trihex-groove-80",
    name: "Trihex Groove",
    pattern: "Trihex Groove",
    thickness: "80mm",
    colorMix: "Red / Charcoal / Natural",
    image: "/images/products/cabro/trihex groove.jpeg",
    bestFor: "Service roads, petrol stations, commercial sites.",
    strength: "High-strength 80mm with excellent interlock.",
    surface: "Grooved texture for extra skid resistance.",
  },
  {
    id: "trihex-yellow-60",
    name: "Trihex Yellow",
    pattern: "Trihex Yellow",
    thickness: "60mm",
    colorMix: "Yellow / Natural",
    image: "/images/Trihex-3D-yellow.jpg",
    bestFor: "Driveway highlights, speed strips, borders.",
    strength: "Residential duty, often used as accent colour.",
    surface: "Trihex pattern used for lines and markings.",
  },
  {
    id: "unipaver-80",
    name: "Unipaver",
    pattern: "Unipaver",
    thickness: "80mm",
    colorMix: "Charcoal / Natural",
    image: "/images/zig-zag yellow.jpeg",
    bestFor: "Industrial yards, container yards, forklift routes.",
    strength: "Heavy-duty 80mm for high loads.",
    surface: "S-shaped interlock for excellent stability.",
  },
  {
    id: "wave-60",
    name: "Wave",
    pattern: "Wave",
    thickness: "60mm",
    colorMix: "Grey / Red / Natural",
    image: "/images/WAVE_RED.jpg",
    bestFor: "Gardens, resorts, pool surrounds and paths.",
    strength: "Residential duty decorative paver.",
    surface: "Wave-style profile that creates flowing patterns.",
  },
  {
    id: "3d-zigzag-60",
    name: "3D Zigzag",
    pattern: "3D Zigzag",
    thickness: "60mm",
    colorMix: "Red / Grey / Charcoal",
    image: "/images/3D zig-zag.jpeg",
    bestFor: "Residential driveways and decorative compounds.",
    strength: "Standard duty with striking 3D visual effect.",
    surface: "Zigzag pattern with raised 3D texture.",
  },
  {
    id: "cobblestone-60",
    name: "Cobblestone",
    pattern: "Cobblestone",
    thickness: "60mm",
    colorMix: "Natural / Grey",
    image: "/images/cobblestone.png",
    bestFor: "Garden paths, heritage driveways and courtyards.",
    strength: "Light to medium duty with rustic appeal.",
    surface: "Natural stone-like texture with rounded edges.",
  },
  {
    id: "arrow-80",
    name: "Arrow Paver",
    pattern: "Arrow",
    thickness: "80mm",
    colorMix: "Grey / Charcoal",
    image: "/images/Arrow-pavers.png",
    bestFor: "Parking lots, commercial yards and access roads.",
    strength: "Heavy-duty 80mm with directional interlock.",
    surface: "Arrow-shaped profile for maximum grip under heavy loads.",
  },
  {
    id: "colorado-60",
    name: "Colorado",
    pattern: "Colorado",
    thickness: "60mm",
    colorMix: "Red / Natural / Mixed",
    image: "/images/Colorado shape.jpg",
    bestFor: "Driveways, patios and garden walkways.",
    strength: "Residential duty with unique interlocking profile.",
    surface: "Distinct Colorado shape for eye-catching layouts.",
  },
  {
    id: "crown-60",
    name: "Crown Shape",
    pattern: "Crown",
    thickness: "60mm",
    colorMix: "Red / Grey / Natural",
    image: "/images/crown shape.jpeg",
    bestFor: "Premium driveways and entrance features.",
    strength: "Decorative residential duty.",
    surface: "Crown-shaped profile for an elegant premium finish.",
  },
  {
    id: "i-shape-80",
    name: "I-Shape",
    pattern: "I-Shape",
    thickness: "80mm",
    colorMix: "Grey / Charcoal",
    image: "/images/i-shape.jpeg",
    bestFor: "Heavy traffic roads, truck yards and industrial areas.",
    strength: "Heavy-duty 80mm rated for trucks and containers.",
    surface: "I-shaped profile for maximum mechanical interlock.",
  },
  {
    id: "interlocking-colored-60",
    name: "Coloured Interlocking",
    pattern: "Interlocking",
    thickness: "60mm",
    colorMix: "Mixed Colours",
    image: "/images/interlocking colored pavers.jpeg",
    bestFor: "Decorative driveways, walkways and estate entrances.",
    strength: "Standard duty with vibrant colour combinations.",
    surface: "Standard interlock with multi-colour finish.",
  },
  {
    id: "gear-swirl-60",
    name: "Gear Swirl",
    pattern: "Gear Swirl",
    thickness: "60mm",
    colorMix: "Red / Charcoal / Yellow",
    image: "/images/interlocking.jpeg",
    bestFor: "Courtyards, show homes and decorative compounds.",
    strength: "Standard duty with tight rotational interlock.",
    surface: "Gear-shaped profile that creates mesmerizing swirl patterns.",
  },
  {
    id: "clay-brick-60",
    name: "Clay Brick Bond",
    pattern: "Brick Bond",
    thickness: "60mm",
    colorMix: "Red / Terracotta",
    image: "/images/Clay-paving-blocks.jpg",
    bestFor: "Traditional estates, verandas and heritage-style paths.",
    strength: "Residential duty with timeless appeal.",
    surface: "Rectangular brick layout with natural clay-tone finish.",
  },
  {
    id: "3d-y-block-60",
    name: "3D Y-Block",
    pattern: "3D Geometric",
    thickness: "60mm",
    colorMix: "Grey / White / Charcoal",
    image: "/images/kerbstone.jpg",
    bestFor: "Modern driveways, showrooms and premium entrances.",
    strength: "Standard duty with strong visual depth effect.",
    surface: "Y-shaped interlocking pieces creating 3D optical illusion.",
  },
  {
    id: "hexagon-deco-60",
    name: "Hexagon Deco",
    pattern: "Hexagon",
    thickness: "60mm",
    colorMix: "Grey / Charcoal / Mixed",
    image: "/images/hexa deco.jpg",
    bestFor: "Patios, outdoor lounges and garden seating areas.",
    strength: "Residential duty with decorative hexagonal design.",
    surface: "Mixed-tone hexagons for an upscale outdoor living feel.",
  },
  {
    id: "diamond-pool-60",
    name: "Diamond Pool Paver",
    pattern: "Diamond",
    thickness: "60mm",
    colorMix: "Cream / Grey",
    image: "/images/square pave.jpg",
    bestFor: "Pool surrounds, resort decks and luxury gardens.",
    strength: "Residential duty with slip-resistant surface.",
    surface: "Large diamond grid pattern with clean premium lines.",
  },
  {
    id: "coloured-dumble-60",
    name: "Coloured Dumble",
    pattern: "Dumble",
    thickness: "60mm",
    colorMix: "Red / Yellow / Charcoal",
    image: "/images/Each house owner is willing to create wonderful….jpeg",
    bestFor: "Garden paths, residential compounds and courtyards.",
    strength: "Standard duty with vibrant colour mixes.",
    surface: "Interlocking bone shape with multi-colour decorative finish.",
  },
  {
    id: "crown-compound-60",
    name: "Crown Compound",
    pattern: "Crown",
    thickness: "60mm",
    colorMix: "Red / Orange / Grey",
    image: "/images/_Paver Blocks__ Where functionality meets flair —….jpeg",
    bestFor: "Estate compounds, driveways and entrance features.",
    strength: "Standard duty with decorative crown pattern.",
    surface: "Crown-shaped blocks in multi-colour compound layout.",
  },
  {
    id: "chinaman-60",
    name: "Chinaman Paver",
    pattern: "Chinaman",
    thickness: "60mm",
    colorMix: "Red / Yellow / Grey",
    image: "/images/Chinaman pavers a leading manufacturer of Concrete….jpeg",
    bestFor: "Institutional compounds, temple grounds and large courtyards.",
    strength: "Standard duty with high visual impact.",
    surface: "Wide interlocking profile with bold striped colour layout.",
  },
  {
    id: "cobblestone-charcoal-60",
    name: "Cobblestone Charcoal",
    pattern: "Cobblestone",
    thickness: "60mm",
    colorMix: "Charcoal / Dark Grey",
    image: "/images/Perfect Work of Paver Block.jpeg",
    bestFor: "Premium driveways, curved entrances and feature areas.",
    strength: "Residential duty with artisan-style laying pattern.",
    surface: "Small cobblestone units laid in flowing fan curves.",
  },
  {
    id: "luxury-hex-60",
    name: "Luxury Hex Pathway",
    pattern: "Hexagon",
    thickness: "60mm",
    colorMix: "Charcoal / Beige",
    image: "/images/Masterpieces.jpeg",
    bestFor: "High-end residential landscapes, resort pathways and lounge patios.",
    strength: "Premium finish for low-traffic decorative zones.",
    surface: "Large hexagonal tiles with embedded lighting-ready joints.",
  },
];

/* ------------ PAGE COMPONENT ------------ */

export default function CabroProductsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<CabroProduct | null>(null);
  const [viewing, setViewing] = useState<YardType | null>(null);
  const [slide, setSlide] = useState(0);

  const openYardType = (type: YardType) => {
    setViewing(type);
    setSlide(0);
  };

  useEffect(() => {
    if (!viewing) return;
    const last = viewing.media.length - 1;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewing(null);
      if (e.key === "ArrowRight") setSlide((s) => (s === last ? 0 : s + 1));
      if (e.key === "ArrowLeft") setSlide((s) => (s === 0 ? last : s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewing]);

  const filteredProducts = useMemo(() => {
    if (filter === "all") return cabroProducts;
    return cabroProducts.filter((p) => p.thickness === filter);
  }, [filter]);

  return (
    <section
      id="cabro-gallery"
      className="min-h-screen py-12 sm:py-16 lg:py-20 font-sans bg-gradient-to-b from-[#f3ece1] to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_minmax(0,1fr)] gap-10 lg:gap-14 items-center mb-12 lg:mb-16">
          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-black/10 bg-white">
              <div className="aspect-[16/9] relative">
                <Image
                  src="/images/forcard.png"
                  alt="Premium cabro driveway installation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* Hero text */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/80 px-4 py-1.5 mb-4">
              <span
                className="h-2 w-2 rounded-full animate-pulse"
                style={{ backgroundColor: BRAND_GOLD }}
              />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3d4246]">
                Cabro Paving Blocks
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-3">
              Cabro Blocks in Kenya{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${BRAND_GOLD}, ${BRAND_GOLD_DARK})`,
                }}
              >
                — for Every Project
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#3d4246] leading-relaxed mb-5 max-w-xl">
              We manufacture interlocking cabro paving blocks at our Kiambu
              yard and supply or install them across Nairobi and nearby
              counties — from 60mm residential pavers to 80mm heavy-duty
              patterns for industrial yards and estate access roads.
            </p>

            <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-[#3d4246]">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm border border-sand">
                <Ruler className="w-4 h-4 text-[#4f5356]" />
                50mm, 60mm &amp; 80mm thickness options
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm border border-sand">
                <Grid3X3 className="w-4 h-4 text-[#4f5356]" />
                Brick, Dumble, Trihex, Unipaver &amp; more
              </div>
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-charcoal text-white shadow-sm transition hover:bg-[#2c3134]"
              >
                <Calculator className="w-4 h-4 text-rust-light" />
                From {kes(PRICE_RANGE.from)}/m² · price your area
              </a>
            </div>
          </motion.div>
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-charcoal">
              Cabro Gallery
            </h2>
            <p className="text-xs sm:text-sm text-[#4f5356]">
              Tap any pattern to view details, thickness and ideal usage.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2 bg-white/80 p-1.5 rounded-full border border-sand">
            {[
              { id: "all", label: "All" },
              { id: "60mm", label: "60mm" },
              { id: "80mm", label: "80mm" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id as Filter)}
                className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${
                  filter === f.id
                    ? "bg-charcoal text-white shadow-sm"
                    : "bg-transparent text-[#3d4246] hover:bg-[#ede4d5]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.button
              key={product.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              onClick={() => setActive(product)}
              className="group relative w-full overflow-hidden rounded-2xl bg-white border border-sand shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={product.image}
                  alt={`${product.name} cabro paving block, ${product.thickness}, ${product.colorMix}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <div className="text-left">
                    <p className="font-semibold text-white truncate">
                      {product.name}
                    </p>
                    <p className="text-white/80 truncate">
                      {product.pattern} • {product.thickness}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 text-[10px] sm:text-xs font-semibold text-charcoal">
                    View details
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <section className="mt-16" aria-labelledby="cabro-yard-gallery-heading">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
            <div className="max-w-xl">
              <h2 id="cabro-yard-gallery-heading" className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
                Fresh from our production yard
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4f5356]">
                Real photos from our Kiambu yard, grouped by pattern. Tap a
                pattern to see every shot.
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#8a8f92] tabular-nums">
              {YARD_STOCK.length} patterns ·{" "}
              {YARD_STOCK.flatMap((t) => t.media).filter((m) => m.kind === "clip").length} yard clips
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {YARD_STOCK.map((type, index) => {
              const photos = type.media.filter((m) => m.kind === "photo");
              const clipCount = type.media.length - photos.length;
              const lead = index === 0;

              return (
                <motion.button
                  key={type.id}
                  type="button"
                  onClick={() => openYardType(type)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
                  aria-label={`View ${type.name} cabro photos`}
                  className={`group relative overflow-hidden rounded-2xl bg-[#e4dccd] text-left shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-lg ${
                    lead ? "col-span-2 aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto" : "aspect-[4/5]"
                  }`}
                >
                  {lead ? (
                    <div className="absolute inset-0 grid grid-cols-[1.4fr_1fr] grid-rows-2 gap-1">
                      {photos.slice(0, 3).map((p, i) => (
                        <div key={p.src} className={`relative overflow-hidden ${i === 0 ? "row-span-2" : ""}`}>
                          <Image
                            src={p.src}
                            alt={p.caption}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes={i === 0 ? "(max-width: 1024px) 60vw, 40vw" : "(max-width: 1024px) 40vw, 25vw"}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Image
                      src={photos[0].src}
                      alt={photos[0].caption}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                  )}

                  <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-charcoal tabular-nums shadow-sm">
                    <span className="inline-flex items-center gap-1">
                      <Images className="h-3.5 w-3.5" />
                      {photos.length}
                    </span>
                    {clipCount > 0 && (
                      <span className="inline-flex items-center gap-1 border-l border-charcoal/15 pl-2">
                        <Play className="h-3 w-3 fill-current" />
                        {clipCount}
                      </span>
                    )}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pb-3.5 pt-14 sm:px-5 sm:pb-5">
                    <h3 className={`font-display font-bold text-white ${lead ? "text-xl sm:text-2xl" : "text-base sm:text-xl"}`}>
                      {type.name}
                    </h3>
                    <p className={`mt-1 max-w-sm text-xs sm:text-sm text-white/75 ${lead ? "" : "hidden sm:block"}`}>
                      {type.pitch}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="flex -space-x-1">
                        {type.colours.map((c) => (
                          <span
                            key={c}
                            title={c}
                            className="h-4 w-4 rounded-full ring-2 ring-black/40"
                            style={{ backgroundColor: SWATCH[c] }}
                          />
                        ))}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-white">
                        View
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* 60mm VS 80mm */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 items-start">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
              60mm vs 80mm cabro — a quick comparison
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
              Thickness is the first decision on any cabro project. As a rule
              of thumb: 60mm for people and cars, 80mm wherever lorries, buses
              or constant traffic will pass. For the full breakdown, read our{" "}
              <Link
                href="/guides/60mm-vs-80mm-cabro"
                className="font-semibold text-[#ad4527] hover:underline"
              >
                60mm vs 80mm cabro guide
              </Link>
              .
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
              All our blocks are machine vibro-compacted at our production yard
              on Githunguri Road, Kiambu, for consistent density and a uniform
              finish.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-sand bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f3ece1] text-left text-[#4f5356]">
                  <th className="px-4 py-3 font-semibold"> </th>
                  <th className="px-4 py-3 font-semibold">60mm cabro</th>
                  <th className="px-4 py-3 font-semibold">80mm cabro</th>
                </tr>
              </thead>
              <tbody className="text-[#2c3134]">
                <tr className="border-t border-[#ede4d5]">
                  <td className="px-4 py-3 font-medium text-[#4f5356]">Best for</td>
                  <td className="px-4 py-3">Driveways, compounds, walkways, patios</td>
                  <td className="px-4 py-3">Parking lots, estate roads, petrol stations, yards</td>
                </tr>
                <tr className="border-t border-[#ede4d5]">
                  <td className="px-4 py-3 font-medium text-[#4f5356]">Traffic</td>
                  <td className="px-4 py-3">Pedestrians &amp; light vehicles</td>
                  <td className="px-4 py-3">Trucks &amp; frequent heavy traffic</td>
                </tr>
                <tr className="border-t border-[#ede4d5]">
                  <td className="px-4 py-3 font-medium text-[#4f5356]">Patterns</td>
                  <td className="px-4 py-3">Widest choice of shapes &amp; colours</td>
                  <td className="px-4 py-3">Trihex, unipaver, zigzag &amp; other heavy-duty profiles</td>
                </tr>
                <tr className="border-t border-[#ede4d5]">
                  <td className="px-4 py-3 font-medium text-[#4f5356]">Base needed</td>
                  <td className="px-4 py-3">Compacted base for light loads</td>
                  <td className="px-4 py-3">Well-compacted, thicker base with edge restraints</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SUPPLY, DELIVERY & INSTALLATION */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-sand bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rust/15">
                <Truck className="h-5 w-5 text-[#ad4527]" />
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold text-charcoal">
                Supply &amp; delivery
              </h2>
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
              Order blocks only and we deliver from our Kiambu yard to sites
              across Nairobi, Kiambu, Ruiru, Thika, Juja, Githunguri and nearby
              areas. Delivery is scheduled by location and quantity — share
              your site location when requesting a quote.
            </p>
          </div>

          <div className="rounded-2xl border border-sand bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rust/15">
                <Hammer className="h-5 w-5 text-[#ad4527]" />
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold text-charcoal">
                Professional installation
              </h2>
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
              Our teams handle the full job: site assessment, excavation, base
              compaction, laying, cutting, kerbs and sand filling. See how we
              work on the{" "}
              <Link
                href="/cabro-installation-nairobi"
                className="font-semibold text-[#ad4527] hover:underline"
              >
                cabro installation page
              </Link>{" "}
              or browse{" "}
              <Link
                href="/projects"
                className="font-semibold text-[#ad4527] hover:underline"
              >
                cabro project gallery
              </Link>
              .
            </p>
          </div>
        </div>

        {/* PRICE CALCULATOR */}
        <section
          id="calculator"
          aria-labelledby="cabro-calculator-heading"
          className="mt-14 scroll-mt-28 rounded-3xl border border-sand bg-white p-5 sm:p-8"
        >
          <div className="mb-8 max-w-2xl">
            <h2 id="cabro-calculator-heading" className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
              Cabro prices per m², worked out for your area
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3d4246] leading-relaxed">
              Enter your area and every block on our price list is priced for it. Delivery and installation depend
              on your site, so we quote those separately. See{" "}
              <Link
                href="/cabro-blocks-prices-kenya"
                className="font-semibold text-[#ad4527] hover:underline"
              >
                what else goes into the final cost
              </Link>
              .
            </p>
          </div>
          <CabroCalculator />
        </section>

        {/* FAQ */}
        <div className="mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
            Cabro blocks — frequently asked questions
          </h2>
          <div className="mt-5 space-y-3 max-w-3xl">
            {CABRO_FAQS.map((faq) => (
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
          <div className="mr-auto">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Ready to pave? Get a current quotation.
            </h2>
            <p className="mt-1 text-sm text-white/70">
              Share your location and area size — we&apos;ll advise on
              thickness, pattern and pricing.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-rust px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Request a cabro quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappLink(
              "Hello Nairobi Cabros, I'm viewing your cabro blocks page. Please share availability and a quotation for my project."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4 text-rust-light" />
            WhatsApp us
          </a>
        </div>
      </div>

      {/* MODAL / LIGHTBOX */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
                aria-label="Close cabro details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Image */}
                <div className="relative h-64 sm:h-80 lg:h-full">
                  <Image
                    src={active.image}
                    alt={`${active.name} cabro paving block, ${active.thickness}, ${active.colorMix}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8 flex flex-col gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate mb-1">
                      Cabro Pattern
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-charcoal">
                      {active.name}
                    </h3>
                    <p className="text-sm text-[#4f5356] mt-1">
                      {active.pattern} • {active.thickness} • {active.colorMix}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#3d4246] leading-relaxed">
                    {active.bestFor}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-[#f3ece1] border border-[#ede4d5] p-3">
                      <p className="text-[11px] font-semibold uppercase text-slate mb-1">
                        Strength &amp; Performance
                      </p>
                      <p className="text-[#2c3134]">{active.strength}</p>
                    </div>
                    <div className="rounded-xl bg-[#f3ece1] border border-[#ede4d5] p-3">
                      <p className="text-[11px] font-semibold uppercase text-slate mb-1">
                        Surface &amp; Finish
                      </p>
                      <p className="text-[#2c3134]">{active.surface}</p>
                    </div>
                  </div>

                  <div className="mt-2 text-[11px] sm:text-xs text-slate">
                    Tip: For heavy trucks and industrial yards, we recommend{" "}
                    <span className="font-semibold">80mm cabro</span> with a
                    well-compacted base and proper edge restraints.
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* YARD VIEWER: every photo and clip for one cabro type */}
      <AnimatePresence>
        {viewing && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewing(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${viewing.name} cabro photos`}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative grid max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-[#1d2022] text-white shadow-2xl lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[50vh] bg-black sm:h-[60vh] lg:h-[80vh]">
                {viewing.media[slide].kind === "photo" ? (
                  <Image
                    key={viewing.media[slide].src}
                    src={viewing.media[slide].src}
                    alt={viewing.media[slide].caption}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                ) : (
                  <video
                    key={viewing.media[slide].src}
                    src={viewing.media[slide].src}
                    controls
                    autoPlay
                    muted
                    playsInline
                    className="h-full w-full object-contain"
                  />
                )}

                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs tabular-nums">
                  {slide + 1} / {viewing.media.length}
                </span>

                {viewing.media.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSlide((s) => (s === 0 ? viewing.media.length - 1 : s - 1))}
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 hover:bg-black/80"
                      aria-label="Previous"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlide((s) => (s === viewing.media.length - 1 ? 0 : s + 1))}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 hover:bg-black/80"
                      aria-label="Next"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-4 p-5 sm:p-6 lg:overflow-y-auto">
                <div className="pr-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e0a58f]">
                    From our yard
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold">{viewing.name}</h3>
                  <p className="mt-1.5 text-sm text-white/70">{viewing.pitch}</p>
                </div>

                <p className="min-h-10 text-sm text-white/90" aria-live="polite">
                  {viewing.media[slide].caption}
                </p>

                <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-3">
                  {viewing.media.map((m, i) => (
                    <button
                      key={m.src}
                      type="button"
                      onClick={() => setSlide(i)}
                      aria-label={m.caption}
                      aria-current={i === slide}
                      className={`relative aspect-square overflow-hidden rounded-lg ring-2 transition ${
                        i === slide ? "ring-[#e0a58f]" : "ring-transparent opacity-55 hover:opacity-100"
                      }`}
                    >
                      {m.kind === "photo" ? (
                        <Image src={m.src} alt="" fill className="object-cover" sizes="96px" />
                      ) : (
                        <>
                          <video src={`${m.src}#t=0.1`} muted playsInline preload="metadata" className="h-full w-full object-cover" />
                          <Play className="absolute inset-0 m-auto h-5 w-5 fill-white text-white drop-shadow" />
                        </>
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <Link
                    href={`/quote?product=cabro&pattern=${encodeURIComponent(viewing.name)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-rust px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ad4527]"
                  >
                    Get a quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappLink(
                      `Hello Nairobi Cabros, I saw your ${viewing.name} cabro on the website. Please share availability and a quotation.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4 text-rust-light" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewing(null)}
                className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 hover:bg-black/80"
                aria-label="Close photos"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
