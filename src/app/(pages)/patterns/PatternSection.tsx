// app/patterns/page.tsx
"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Grid3x3,
  Hexagon,
  Square,
  Shield,
  Award,
  ArrowRight,
} from "lucide-react";

type PatternType =
  | "hexagonal"
  | "interlocking"
  | "zigzag"
  | "geometric"
  | "traditional";

type Pattern = {
  id: number;
  name: string;
  type: PatternType;
  use: "residential" | "commercial" | "industrial" | "landscape";
  thickness: string;
  load: "Light" | "Medium" | "Heavy" | "Extra Heavy";
  features: string[];
  image: string;
};

const BRAND_GOLD = "#c1502e";
const BRAND_GOLD_DARK = "#ad4527";

// ✅ Fixed type: React.ReactNode (not React.ReactMode)
const patternTypes: {
  id: PatternType | "all";
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: "all", label: "All", icon: <Grid3x3 size={16} /> },
  { id: "hexagonal", label: "Trihex", icon: <Hexagon size={16} /> },
  { id: "interlocking", label: "Uni-Paver", icon: <Grid3x3 size={16} /> },
  { id: "zigzag", label: "Zigzag", icon: <Square size={16} /> },
  { id: "geometric", label: "Square / Plaza", icon: <Square size={16} /> },
  { id: "traditional", label: "Brick Bond", icon: <Shield size={16} /> },
];

// Full catalogue. The homepage reads its length, so counts stay in sync.
export const patternsData: Pattern[] = [
  {
    id: 1,
    name: "Trihex Groove – 60mm",
    type: "hexagonal",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Modern look", "Good drainage", "Estate driveways"],
    image: "/images/trihex-red-black-yellow.jpeg",
  },
  {
    id: 2,
    name: "Trihex Broad – 80mm",
    type: "hexagonal",
    use: "industrial",
    thickness: "80mm",
    load: "Heavy",
    features: ["Heavy duty", "Truck yards", "Industrial sites"],
    image: "/images/yellow-trihex.jpeg",
  },
  {
    id: 3,
    name: "Uni-Paver Classic",
    type: "interlocking",
    use: "commercial",
    thickness: "60mm / 80mm",
    load: "Medium",
    features: ["Neat joints", "Large compounds", "Institutions"],
    image: "/images/classic interlock.jpeg",
  },
  {
    id: 4,
    name: "Zigzag Heavy Duty",
    type: "zigzag",
    use: "industrial",
    thickness: "80mm",
    load: "Extra Heavy",
    features: ["High load", "Turning trucks", "Busy yards"],
    image: "/images/3D-zigzag.jpg",
  },
  {
    id: 5,
    name: "Square Plaza – 400x400",
    type: "geometric",
    use: "landscape",
    thickness: "60mm",
    load: "Light",
    features: ["Courtyards", "Plazas", "Outdoor seating"],
    image: "/images/square.jpg",
  },
  {
    id: 6,
    name: "Brick Bond – Rectangular",
    type: "traditional",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Classic look", "Paths", "Verandas"],
    image: "/images/Behaton.jpg",
  },
  {
    id: 7,
    name: "3D Zigzag Coloured",
    type: "zigzag",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["3D effect", "Multi-colour", "Decorative"],
    image: "/images/3D-zigzag-Coloured-Paving-Blocks.jpg",
  },
  {
    id: 8,
    name: "Colorado Shape",
    type: "interlocking",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Unique profile", "Tight interlock", "Driveways"],
    image: "/images/Colorado shape.jpg",
  },
  {
    id: 9,
    name: "Crown Shape",
    type: "geometric",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Premium look", "Entrances", "Feature areas"],
    image: "/images/crown shape.jpeg",
  },
  {
    id: 10,
    name: "I-Shape Heavy Duty",
    type: "interlocking",
    use: "industrial",
    thickness: "80mm",
    load: "Extra Heavy",
    features: ["Max interlock", "Container yards", "Truck bays"],
    image: "/images/i-shape.jpeg",
  },
  {
    id: 11,
    name: "Arrow Paver",
    type: "interlocking",
    use: "commercial",
    thickness: "80mm",
    load: "Heavy",
    features: ["Directional grip", "Parking lots", "Access roads"],
    image: "/images/Arrow-pavers.png",
  },
  {
    id: 12,
    name: "Cobblestone Classic",
    type: "traditional",
    use: "landscape",
    thickness: "60mm",
    load: "Light",
    features: ["Rustic charm", "Garden paths", "Heritage look"],
    image: "/images/cobblestone.png",
  },
  {
    id: 13,
    name: "Round Dumble",
    type: "interlocking",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Curved edges", "Flowing designs", "Compounds"],
    image: "/images/Round-Dumble-Paver-Block..jpg",
  },
  {
    id: 14,
    name: "Hexagon Honeycomb",
    type: "hexagonal",
    use: "landscape",
    thickness: "60mm",
    load: "Light",
    features: ["Playgrounds", "Decorative zones", "Gardens"],
    image: "/images/Hexagon Honeycomb.jpeg",
  },
  {
    id: 15,
    name: "Wave Red",
    type: "geometric",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Flowing pattern", "Pool surrounds", "Resorts"],
    image: "/images/WAVE_RED.jpg",
  },
  {
    id: 16,
    name: "Fan Paver",
    type: "geometric",
    use: "landscape",
    thickness: "60mm",
    load: "Light",
    features: ["Curved layouts", "Circles", "Entrance features"],
    image: "/images/fan.jpeg",
  },
  {
    id: 17,
    name: "Gear Swirl",
    type: "interlocking",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Rotational pattern", "Decorative compounds", "Show homes"],
    image: "/images/interlocking.jpeg",
  },
  {
    id: 18,
    name: "3D Y-Block",
    type: "geometric",
    use: "commercial",
    thickness: "60mm",
    load: "Medium",
    features: ["3D optical illusion", "Modern look", "Showrooms"],
    image: "/images/kerbstone.jpg",
  },
  {
    id: 19,
    name: "Clay Brick Bond",
    type: "traditional",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Classic look", "Heritage style", "Verandas"],
    image: "/images/Clay-paving-blocks.jpg",
  },
  {
    id: 20,
    name: "Hexagon Deco",
    type: "hexagonal",
    use: "landscape",
    thickness: "60mm",
    load: "Light",
    features: ["Outdoor patios", "Fire pit areas", "Garden lounges"],
    image: "/images/hexa deco.jpg",
  },
  {
    id: 21,
    name: "Diamond Pool Paver",
    type: "geometric",
    use: "landscape",
    thickness: "60mm",
    load: "Light",
    features: ["Pool surrounds", "Resort decks", "Luxury gardens"],
    image: "/images/square pave.jpg",
  },
  {
    id: 22,
    name: "Boardwalk Zigzag",
    type: "zigzag",
    use: "commercial",
    thickness: "80mm",
    load: "Heavy",
    features: ["Walkways", "Ramps", "Public access areas"],
    image: "/images/Australian.jpeg",
  },
  {
    id: 23,
    name: "3D Zigzag Installed",
    type: "zigzag",
    use: "residential",
    thickness: "60mm",
    load: "Medium",
    features: ["Installed finish", "Flower motifs", "Decorative"],
    image: "/images/3D zig-zag installed.jpeg",
  },
  {
    id: 24,
    name: "Chinaman Paver",
    type: "interlocking",
    use: "commercial",
    thickness: "60mm",
    load: "Medium",
    features: ["Bold stripes", "Large compounds", "Institutions"],
    image: "/images/Chinaman pavers a leading manufacturer of Concrete….jpeg",
  },
];

export default function PatternsPage() {
  const [typeFilter, setTypeFilter] = useState<PatternType | "all">("all");
  const [search, setSearch] = useState("");
  const [patterns, setPatterns] = useState<Pattern[]>(patternsData);

  useEffect(() => {
    let list = patternsData;

    if (typeFilter !== "all") {
      list = list.filter((p) => p.type === typeFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.features.some((f) => f.toLowerCase().includes(q))
      );
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- synchronize filtered gallery with controls
    setPatterns(list);
  }, [typeFilter, search]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3ece1] to-white">
      {/* HERO (compact, professional) */}
      <section className="bg-[#181b1d] text-white border-b border-[#2c3134]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: BRAND_GOLD }}
              />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#d3c8b6]">
                Cabro Patterns Catalogue
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                Patterns{" "}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${BRAND_GOLD}, ${BRAND_GOLD_DARK})`,
                  }}
                >
                  available from Nairobi Cabros
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#d3c8b6] max-w-xl">
                A quick visual guide to the main patterns we supply for
                driveways, yards, compounds and landscapes.
              </p>
            </div>

            {/* Search */}
            <div className="mt-4 max-w-md">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-grey"
                  size={18}
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search pattern or use (e.g. driveway, yard)"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white/5 border border-white/15 text-sm placeholder:text-grey focus:outline-none focus:ring-2 focus:ring-[rgba(255,191,0,0.9)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <section className="py-8 sm:py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 lg:space-y-8">
          {/* Top row: label + filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-[#3d4246]">
              <div className="p-1.5 rounded-full bg-white shadow-sm border border-sand">
                <Award size={14} className="text-[#3d4246]" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-charcoal text-sm">
                  Premium Concrete PM standard patterns
                </span>
                <span className="text-xs text-slate">
                  Full catalogue: {patternsData.length} patterns • choose
                  based on traffic + look
                </span>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              {patternTypes.map((t) => {
                const active = typeFilter === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTypeFilter(t.id as PatternType | "all")}
                    className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm border transition-colors whitespace-nowrap ${
                      active
                        ? "bg-charcoal text-white border-charcoal shadow-sm"
                        : "bg-white text-[#2c3134] border-sand hover:bg-[#f3ece1]"
                    }`}
                  >
                    <span
                      className={
                        active
                          ? "text-[rgba(255,191,0,0.95)]"
                          : "text-slate"
                      }
                    >
                      {t.icon}
                    </span>
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {patterns.map((pattern) => (
              <article
                key={pattern.id}
                className="group bg-white rounded-2xl overflow-hidden border border-sand/90 shadow-[0_8px_25px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_35px_rgba(15,23,42,0.15)] hover:border-[rgba(255,191,0,0.9)] transition-all duration-200"
              >
                {/* IMAGE */}
                <div className="relative h-44 sm:h-48">
                  <Image
                    src={pattern.image}
                    alt={pattern.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

                  {/* Bottom info overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div className="space-y-0.5 text-xs text-white/95">
                      <div className="font-semibold tracking-tight">
                        {pattern.thickness}
                      </div>
                      <div className="text-[11px] uppercase tracking-wide text-white/80">
                        {pattern.load} load
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-semibold tracking-wide text-charcoal">
                      {pattern.use.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* CONTENT (ALL WORDS INSIDE CARD) */}
                <div className="p-4 sm:p-5 space-y-3">
                  {/* Title */}
                  <header className="space-y-1">
                    <h3 className="font-display text-sm sm:text-base font-semibold text-charcoal leading-snug">
                      {pattern.name}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 text-[11px] text-[#4f5356]">
                      <span className="px-2 py-0.5 rounded-full bg-[#ede4d5]">
                        {pattern.type}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#ede4d5]">
                        {pattern.use}
                      </span>
                    </div>
                  </header>

                  {/* 3 bullets max */}
                  <ul className="space-y-1.5 text-xs text-[#3d4246]">
                    {pattern.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span
                          className="mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: BRAND_GOLD }}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={`/quote?pattern=${encodeURIComponent(pattern.name)}`} className="w-full mt-2 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-charcoal border border-sand rounded-full py-2 hover:bg-[#f3ece1] transition-colors">
                    Use this pattern for my project
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}

            {patterns.length === 0 && (
              <div className="col-span-full text-center text-sm text-[#4f5356] py-10">
                No patterns match your filters. Clear search or change type.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
