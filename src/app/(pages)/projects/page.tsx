"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  CalendarDays,
  Tag,
  ArrowRight,
  Filter,
} from "lucide-react";

/* ---------------- BRAND ---------------- */
const BRAND_GOLD = "#c1502e";
const BRAND_GOLD_DARK = "#ad4527";

/* ---------------- TYPES ---------------- */
type Category =
  | "all"
  | "cabro"
  | "culverts"
  | "fencing"
  | "kerbs"
  | "drainage"
  | "retaining-walls";

type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "all">;
  location: string;
  date: string; // e.g. "Jan 2026"
  scope: string; // one-line summary
  highlights: string[];
  cover: string;
  gallery: string[];
  tags: string[];
};

/* ---------------- DATA ---------------- */
/**
 * Right now you said you have no completed projects yet,
 * so we keep this array empty.
 *
 * When you start getting real jobs + photos,
 * add them here using the same structure.
 */
const PROJECTS: Project[] = [
  {
    id: "proj-001",
    title: "Residential Driveway Cabro Installation",
    category: "cabro",
    location: "Ruiru, Kiambu",
    date: "Mar 2026",
    scope: "60mm cabro driveway with clean edging and drainage fall for a residential compound.",
    highlights: ["60mm cabro", "Neat finishing", "Proper edge restraint"],
    cover: "/images/Driveways.png",
    gallery: [
      "/images/home.jpg",
      "/images/forcard.png",
      "/images/luxury pathway.png",
    ],
    tags: ["Residential", "Cabro", "Driveway"],
  },
  {
    id: "proj-002",
    title: "Commercial Parking Lot Paving",
    category: "cabro",
    location: "Nairobi CBD",
    date: "Feb 2026",
    scope: "80mm heavy-duty cabro for a commercial parking area with truck access zones.",
    highlights: ["80mm cabro", "Heavy traffic rated", "Defined parking bays"],
    cover: "/images/Parking Lot.jpeg",
    gallery: [
      "/images/industrial yard.png",
      "/images/mall.png",
    ],
    tags: ["Commercial", "Cabro", "Parking"],
  },
  {
    id: "proj-003",
    title: "Industrial Yard Paving",
    category: "cabro",
    location: "Thika Road",
    date: "Jan 2026",
    scope: "Heavy-duty 80mm unipaver installation for an industrial loading yard.",
    highlights: ["80mm unipaver", "Truck-rated base", "Large area coverage"],
    cover: "/images/industrial yard.png",
    gallery: [
      "/images/Parking Lot.jpeg",
      "/images/Construction.jpeg",
    ],
    tags: ["Industrial", "Cabro", "Heavy Duty"],
  },
  {
    id: "proj-004",
    title: "Culvert Drainage Installation",
    category: "culverts",
    location: "Kiambu County",
    date: "Dec 2025",
    scope: "450mm culverts installed for road crossing drainage in a residential estate.",
    highlights: ["450mm culverts", "Road crossing", "Proper backfill"],
    cover: "/images/products/culverts/Culverts under the road.jpg",
    gallery: [
      "/images/products/culverts/culverts.jpg",
      "/images/products/culverts/250mm culvert.jpg",
    ],
    tags: ["Drainage", "Culverts", "Infrastructure"],
  },
  {
    id: "proj-005",
    title: "Perimeter Fencing for Farm Plot",
    category: "fencing",
    location: "Githunguri",
    date: "Nov 2025",
    scope: "Concrete fencing posts with chain-link for a 2-acre farm boundary.",
    highlights: ["8ft posts", "Chain-link mesh", "Corner strainers"],
    cover: "/images/fence.png",
    gallery: [
      "/images/products/fencing-posts/Standard Fencing Post – 8ft.png",
      "/images/products/fencing-posts/Heavy Duty Fencing Post – 8ft.png",
    ],
    tags: ["Fencing", "Farm", "Boundary"],
  },
  {
    id: "proj-006",
    title: "Estate Kerbstone & Drainage Finishing",
    category: "kerbs",
    location: "Ruiru",
    date: "Feb 2026",
    scope: "Kerbstone edging and drainage channels for a gated residential estate.",
    highlights: ["Clean kerb edges", "Drainage channels", "Estate finish"],
    cover: "/images/kerbs-drainage.jpg",
    gallery: [
      "/images/products/kerbs-drainage/kerbs 1 (1).jpeg",
      "/images/products/kerbs-drainage/kerbs 1 (2).jpeg",
      "/images/products/kerbs-drainage/kerbs 1 (3).jpeg",
    ],
    tags: ["Kerbs", "Drainage", "Estate"],
  },
  {
    id: "proj-007",
    title: "Decorative Compound Paving",
    category: "cabro",
    location: "Kiambu",
    date: "Dec 2025",
    scope: "Colourful round dumble cabro with decorative flower motifs for a residential compound.",
    highlights: ["Round dumble", "Multi-colour design", "Flower motifs"],
    cover: "/images/WhatsApp Image 2025-12-01 at 8.46.41 AM.jpeg",
    gallery: [
      "/images/WhatsApp Image 2025-12-01 at 8.46.43 AM.jpeg",
      "/images/WhatsApp Image 2025-12-01 at 8.46.45 AM.jpeg",
      "/images/WhatsApp Image 2025-12-01 at 8.46.49 AM.jpeg",
    ],
    tags: ["Residential", "Cabro", "Decorative"],
  },
  {
    id: "proj-008",
    title: "Estate Gate Driveway",
    category: "cabro",
    location: "Nairobi",
    date: "Jan 2026",
    scope: "Grey zigzag heavy-duty cabro installed at estate entrance driveway with gate access.",
    highlights: ["Zigzag pattern", "Gate-to-gate coverage", "Heavy duty"],
    cover: "/images/zizag2.jpg",
    gallery: [
      "/images/zigzag.jpeg",
      "/images/industrial yard.png",
    ],
    tags: ["Residential", "Cabro", "Driveway"],
  },
  {
    id: "proj-009",
    title: "Cobblestone Curved Driveway",
    category: "cabro",
    location: "Runda",
    date: "Mar 2026",
    scope: "Charcoal cobblestone pavers laid in flowing fan curves for a premium curved driveway.",
    highlights: ["Cobblestone finish", "Curved pattern", "Premium look"],
    cover: "/images/Perfect Work of Paver Block.jpeg",
    gallery: [
      "/images/cobblestone.png",
      "/images/Driveways.png",
    ],
    tags: ["Residential", "Cabro", "Premium"],
  },
  {
    id: "proj-010",
    title: "Retaining Wall Landscaping",
    category: "retaining-walls",
    location: "Karen",
    date: "Feb 2026",
    scope: "Multi-tier retaining wall with integrated steps and landscaped planting beds.",
    highlights: ["Retaining blocks", "Integrated steps", "Erosion control"],
    cover: "/images/kerbs erosion control.png",
    gallery: [
      "/images/Retaining Walls.png",
      "/images/kerbs-drainage.jpg",
    ],
    tags: ["Retaining Walls", "Landscaping", "Erosion Control"],
  },
  {
    id: "proj-011",
    title: "Luxury Hex Patio Installation",
    category: "cabro",
    location: "Kitisuru",
    date: "Mar 2026",
    scope: "Premium hexagonal paving with charcoal and beige tones for outdoor lounge area.",
    highlights: ["Hexagonal pattern", "Night lighting ready", "Outdoor lounge"],
    cover: "/images/Masterpieces.jpeg",
    gallery: [
      "/images/hexa deco.jpg",
      "/images/square pave.jpg",
    ],
    tags: ["Residential", "Cabro", "Premium"],
  },
  {
    id: "proj-012",
    title: "Park Walkway Paving",
    category: "cabro",
    location: "Ruaka",
    date: "Jan 2026",
    scope: "Round dumble pavers in pink and beige tones for a landscaped park walkway.",
    highlights: ["Round dumble", "Park pathway", "Landscaped edges"],
    cover: "/images/round trihex 1.jpeg",
    gallery: [
      "/images/Garden cabros.png",
      "/images/luxury pathway.png",
    ],
    tags: ["Landscape", "Cabro", "Walkway"],
  },
  {
    id: "proj-013",
    title: "Concrete Fence Boundary",
    category: "fencing",
    location: "Limuru",
    date: "Dec 2025",
    scope: "Concrete fence posts with chain-link and barbed wire for a farm perimeter.",
    highlights: ["Concrete posts", "Chain-link mesh", "Barbed wire top"],
    cover: "/images/concrete fence.png",
    gallery: [
      "/images/fence.png",
      "/images/products/fencing-posts/fence.png",
    ],
    tags: ["Fencing", "Farm", "Perimeter"],
  },
];

// Dates, locations and results for these draft records have not been verified.
// Do not publish them as case studies until the business confirms each field.
const VERIFIED_PROJECTS = PROJECTS.filter(() => false);

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [active, setActive] = useState<Project | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const categories: { id: Category; label: string }[] = [
    { id: "all", label: "All Projects" },
    { id: "cabro", label: "Cabro" },
    { id: "culverts", label: "Culverts" },
    { id: "drainage", label: "Drainage" },
    { id: "kerbs", label: "Kerbs" },
    { id: "fencing", label: "Fencing" },
    { id: "retaining-walls", label: "Retaining Walls" },
  ];

  const filtered = useMemo(() => {
    if (activeCategory === "all") return VERIFIED_PROJECTS;
    return VERIFIED_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const hasProjects = filtered.length > 0;

  return (
    <section
      className="min-h-screen py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#f3ece1] to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* HERO */}
        <div className="mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border bg-white/80 px-4 py-1.5 mb-4">
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: BRAND_GOLD }}
            />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3d4246]">
              Portfolio
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
            Our{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: `linear-gradient(90deg, ${BRAND_GOLD}, ${BRAND_GOLD_DARK})`,
              }}
            >
              Projects
            </span>
          </h1>

          <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#3d4246] max-w-2xl">
            A showcase of cabro installations, culverts, fencing posts, drainage
            works and other concrete solutions delivered with clean finishing.
          </p>

          {/* CTA row */}
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-charcoal bg-white border border-sand hover:bg-[#f3ece1] transition"
            >
              Request Quotation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#3d4246] bg-white/70 border border-sand hover:bg-white transition"
            >
              View Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 text-sm text-[#4f5356]">
            <Filter className="w-4 h-4" />
            Filter by category
          </div>

          <div className="inline-flex flex-wrap gap-2 bg-white/80 p-1.5 rounded-full border border-sand">
            {categories.map((c) => {
              const isActive = activeCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${
                    isActive
                      ? "bg-charcoal text-white shadow-sm"
                      : "bg-transparent text-[#3d4246] hover:bg-[#ede4d5]"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* GRID / CONTENT */}
        {hasProjects ? (
          /* REAL PROJECTS GRID (for later when you have jobs to show) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, index) => (
              <motion.button
                key={p.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                onClick={() => {
                  setActive(p);
                  setActiveImage(p.cover);
                }}
                className="group w-full text-left rounded-2xl overflow-hidden bg-white border border-sand shadow-sm hover:shadow-md transition"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-white font-semibold truncate">
                        {p.title}
                      </p>
                      <p className="text-white/85 text-xs truncate">
                        {p.location} • {p.date}
                      </p>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 text-[10px] sm:text-xs font-semibold text-charcoal">
                      View <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-sm text-[#3d4246] line-clamp-2">
                    {p.scope}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.slice(0, 3).map((t) => (
                      <span
                        key={`${p.id}-${t}`}
                        className="inline-flex items-center gap-1 rounded-full bg-[#ede4d5] text-[#3d4246] px-2 py-1 text-[11px]"
                      >
                        <Tag className="w-3 h-3" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          /* EMPTY STATE + PROJECT TYPES (current mode since you have no projects yet) */
          <div className="mt-2 space-y-8">
            {/* Empty state message */}
            <div className="rounded-2xl border border-dashed border-[#d3c8b6] bg-white/70 p-6 sm:p-8 text-center">
              <p className="text-sm sm:text-base text-[#3d4246] font-medium">
                Verified case studies are being prepared.
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#4f5356] max-w-xl mx-auto">
                Explore the types of projects we support with
                cabro, culverts, fencing posts, kerbs and other concrete
                products. Contact us for a site-specific quotation.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs sm:text-sm">
                <span className="px-3 py-1 rounded-full bg-charcoal text-white">
                  Residential & Commercial
                </span>
                <span className="px-3 py-1 rounded-full bg-[#ede4d5] text-[#2c3134]">
                  Industrial Yards
                </span>
                <span className="px-3 py-1 rounded-full bg-[#ede4d5] text-[#2c3134]">
                  Farms & Plots
                </span>
              </div>
            </div>

            {/* Project types grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Residential Driveways & Parking",
                  desc: "60mm & 80mm cabro for homes, apartments and gated communities.",
                  points: [
                    "Neat finishing",
                    "Defined edges",
                    "Proper drainage fall",
                  ],
                  image: "/images/Driveways.png",
                },
                {
                  title: "Commercial & Industrial Yards",
                  desc: "Heavy-duty paving and concrete solutions for factories and godowns.",
                  points: [
                    "High load capacity",
                    "Durable surface",
                    "Low maintenance",
                  ],
                  image: "/images/industrial yard.png",
                },
                {
                  title: "Farm & Plot Fencing",
                  desc: "Concrete fence posts with chain-link or barbed wire for secure boundaries.",
                  points: [
                    "Concrete posts",
                    "Termite-proof",
                    "Long-lasting perimeter",
                  ],
                  image: "/images/fence.png",
                },
                {
                  title: "Roadside Drainage & Culverts",
                  desc: "Concrete culverts, kerbs and channels for stormwater management.",
                  points: [
                    "Reinforced culverts",
                    "Proper alignment",
                    "Reduced erosion",
                  ],
                  image: "/images/kerbs-drainage.jpg",
                },
                {
                  title: "Retaining Walls & Slopes",
                  desc: "Retaining wall blocks for sloping compounds and cut embankments.",
                  points: ["Stability", "Erosion control", "Clean face finish"],
                  image: "/images/Retaining Walls.png",
                },
                {
                  title: "Custom Concrete Solutions",
                  desc: "Talk to us about any special applications for our concrete products.",
                  points: [
                    "Site-specific advice",
                    "Product recommendations",
                    "Flexible solutions",
                  ],
                  image: "/images/Construction.jpeg",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-sand shadow-sm overflow-hidden"
                >
                  <div className="relative h-32 sm:h-36">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display text-sm sm:text-base font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#3d4246]">
                      {item.desc}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#3d4246]">
                      {item.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span
                            className="mt-1 h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: BRAND_GOLD }}
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PROJECT MODAL (kept for future when you add real projects) */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActive(null);
              setActiveImage(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => {
                  setActive(null);
                  setActiveImage(null);
                }}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
                aria-label="Close project"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Large image */}
                <div className="relative h-64 sm:h-80 lg:h-[520px] bg-black">
                  <Image
                    src={activeImage || active.cover}
                    alt={active.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8">
                  <div className="mb-4">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-charcoal">
                      {active.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-3 text-xs sm:text-sm text-[#4f5356]">
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {active.location}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="w-4 h-4" />
                        {active.date}
                      </span>
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-[#3d4246] leading-relaxed">
                      {active.scope}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                    {active.highlights.map((h) => (
                      <div
                        key={h}
                        className="rounded-xl bg-[#f3ece1] border border-[#ede4d5] p-3 text-sm text-[#2c3134]"
                      >
                        {h}
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-slate mb-3">
                    Gallery (tap thumbnails)
                  </p>

                  <div className="grid grid-cols-4 gap-2">
                    {[active.cover, ...active.gallery].slice(0, 8).map((src) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setActiveImage(src)}
                        className={`relative aspect-square rounded-xl overflow-hidden border transition ${
                          activeImage === src
                            ? "border-charcoal"
                            : "border-sand hover:border-grey"
                        }`}
                      >
                        <Image
                          src={src}
                          alt={`${active.title} – gallery photo`}
                          fill
                          className="object-cover"
                          sizes="120px"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full bg-[#ede4d5] text-[#3d4246] px-3 py-1 text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center w-full sm:w-auto rounded-full px-5 py-2.5 text-sm font-semibold text-charcoal bg-white border border-sand hover:bg-[#f3ece1] transition"
                    >
                      Get a Quote <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
