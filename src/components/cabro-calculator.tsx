"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle, Plus, X } from "lucide-react";
import { PAVING_BLOCKS, kes, type PavingBlock } from "@/lib/price-list";
import { AREA_SIZES } from "@/lib/quote-request";
import { site, whatsappLink } from "@/site.config";

type Section = { id: number; length: string; width: string };

const ALLOWANCES = [
  { percent: 0, label: "None" },
  { percent: 5, label: "+5%", hint: "straight edges" },
  { percent: 10, label: "+10%", hint: "curves & 3D patterns" },
];

const MAX_SECTIONS = 6;

// Kenyan figures use commas for thousands, so "1,200" is twelve hundred, not 1.2
const toMetres = (raw: string) => {
  const value = Number.parseFloat(raw.replace(/,/g, ""));
  return Number.isFinite(value) && value > 0 ? value : 0;
};

const keepNumeric = (raw: string) => raw.replace(/[^\d.,]/g, "");

const areaFormat = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 2 });
const sqm = (value: number) => `${areaFormat.format(value)} m²`;

// The quote form sizes cabro jobs in these buckets
const areaBucket = (area: number) =>
  area < 50 ? AREA_SIZES[0] : area <= 200 ? AREA_SIZES[1] : area <= 500 ? AREA_SIZES[2] : AREA_SIZES[3];

const field =
  "block w-full rounded-xl border border-charcoal/25 bg-white py-3 text-base text-charcoal tabular-nums outline-none transition placeholder:text-grey focus:border-rust focus:ring-2 focus:ring-rust/25 sm:text-sm";
const togglePill =
  "cursor-pointer rounded-full px-3.5 py-1.5 text-sm text-charcoal/75 transition-colors hover:text-charcoal has-checked:bg-white has-checked:font-semibold has-checked:text-charcoal has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-rust/50";
const allowancePill =
  "cursor-pointer rounded-full border border-charcoal/20 px-3.5 py-1.5 text-sm text-charcoal/85 transition-colors hover:border-charcoal/40 has-checked:border-rust has-checked:bg-rust has-checked:font-semibold has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-rust/50";
const blockChoice =
  "group relative cursor-pointer rounded-xl border border-charcoal/15 bg-white transition hover:border-charcoal/35 has-checked:border-rust has-checked:ring-1 has-checked:ring-rust has-focus-visible:ring-2 has-focus-visible:ring-rust/50";

function CheckBadge() {
  return (
    <span
      aria-hidden
      className="absolute -top-1.5 -right-1.5 z-10 flex h-5 w-5 scale-50 items-center justify-center rounded-full bg-rust text-white opacity-0 transition duration-200 group-has-checked:scale-100 group-has-checked:opacity-100"
    >
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

export function CabroCalculator() {
  const uid = useId();
  const [blockId, setBlockId] = useState("ordinary-60");
  const [mode, setMode] = useState<"total" | "measure">("total");
  const [totalArea, setTotalArea] = useState("");
  const [sections, setSections] = useState<Section[]>([{ id: 1, length: "", width: "" }]);
  const [allowance, setAllowance] = useState(0);

  const block = PAVING_BLOCKS.find((b) => b.id === blockId) ?? PAVING_BLOCKS[0];
  const ordinary = PAVING_BLOCKS.filter((b) => b.family === "ordinary");
  const threeD = PAVING_BLOCKS.filter((b) => b.family === "3d");

  const sectionArea = (s: Section) => toMetres(s.length) * toMetres(s.width);
  const area =
    mode === "total" ? toMetres(totalArea) : sections.reduce((sum, s) => sum + sectionArea(s), 0);
  const orderArea = area * (1 + allowance / 100);
  const costOf = (b: PavingBlock) => Math.round(orderArea * b.pricePerM2);
  const estimate = costOf(block);
  const priced = area > 0;

  const updateSection = (id: number, key: "length" | "width", value: string) =>
    setSections((list) => list.map((s) => (s.id === id ? { ...s, [key]: keepNumeric(value) } : s)));

  const addSection = () =>
    setSections((list) => [...list, { id: Math.max(...list.map((s) => s.id)) + 1, length: "", width: "" }]);

  const blockLabel = `${block.name}, ${block.thicknessMm}mm`;
  const whatsappMessage = priced
    ? [
        `Hello ${site.name}, I priced my project with the calculator on your website.`,
        `Block: ${blockLabel} (${kes(block.pricePerM2)} per m²)`,
        `Area: ${sqm(area)}${allowance ? ` + ${allowance}% for cuts = ${sqm(orderArea)}` : ""}`,
        `Estimate: ${kes(estimate)} for the blocks`,
        "My site is in: ____",
        "Please confirm availability and the delivery cost.",
      ].join("\n")
    : `Hello ${site.name}, I'm interested in ${blockLabel} at ${kes(block.pricePerM2)} per m². Please help me work out how much I need.`;

  const quoteHref =
    `/quote?product=cabro-supply&pattern=${encodeURIComponent(blockLabel)}` +
    (priced ? `&size=${encodeURIComponent(areaBucket(area))}` : "");

  const receiptRows: [string, string][] = [
    ["Your area", priced ? sqm(area) : "–"],
    ...(allowance && priced ? [[`Cuts & breakage +${allowance}%`, `+ ${sqm(orderArea - area)}`] as [string, string]] : []),
    ["Blocks to order", priced ? sqm(orderArea) : "–"],
    ["Price per m²", kes(block.pricePerM2)],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-10">
        <div className="space-y-10">
          {/* AREA */}
          <section aria-labelledby={`${uid}-area`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 id={`${uid}-area`} className="font-display text-lg font-bold text-charcoal">
                <span className="mr-2 text-rust">1</span>Measure your area
              </h3>
              <div role="radiogroup" aria-label="How to enter the area" className="inline-flex rounded-full bg-charcoal/[0.07] p-1">
                {(
                  [
                    ["total", "I know the m²"],
                    ["measure", "Length × width"],
                  ] as const
                ).map(([id, label]) => (
                  <label key={id} className={togglePill}>
                    <input
                      type="radio"
                      name={`${uid}-mode`}
                      checked={mode === id}
                      onChange={() => setMode(id)}
                      className="sr-only"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            {mode === "total" ? (
              <label className="mt-5 block max-w-xs">
                <span className="text-sm font-medium text-charcoal">Total area to pave</span>
                <span className="relative mt-1.5 block">
                  <input
                    inputMode="decimal"
                    autoComplete="off"
                    value={totalArea}
                    onChange={(e) => setTotalArea(keepNumeric(e.target.value))}
                    placeholder="e.g. 120"
                    className={`${field} pl-4 pr-12`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate">
                    m²
                  </span>
                </span>
              </label>
            ) : (
              <div className="mt-5 max-w-xl">
                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_4.75rem_2rem] items-center gap-x-2 gap-y-2.5">
                  <span className="text-xs font-medium text-slate">Length (m)</span>
                  <span />
                  <span className="text-xs font-medium text-slate">Width (m)</span>
                  <span className="text-right text-xs font-medium text-slate">Area</span>
                  <span />

                  {sections.map((s, i) => (
                    <div key={s.id} className="contents">
                      <input
                        inputMode="decimal"
                        autoComplete="off"
                        aria-label={`Section ${i + 1} length in metres`}
                        value={s.length}
                        onChange={(e) => updateSection(s.id, "length", e.target.value)}
                        placeholder="12"
                        className={`${field} px-3`}
                      />
                      <span aria-hidden className="text-slate">×</span>
                      <input
                        inputMode="decimal"
                        autoComplete="off"
                        aria-label={`Section ${i + 1} width in metres`}
                        value={s.width}
                        onChange={(e) => updateSection(s.id, "width", e.target.value)}
                        placeholder="8"
                        className={`${field} px-3`}
                      />
                      <span className="text-right text-sm font-medium tabular-nums text-charcoal">
                        {sectionArea(s) ? sqm(sectionArea(s)) : "–"}
                      </span>
                      {sections.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => setSections((list) => list.filter((x) => x.id !== s.id))}
                          aria-label={`Remove section ${i + 1}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-slate transition hover:bg-black/5 hover:text-charcoal"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      ) : (
                        <span />
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                  {sections.length < MAX_SECTIONS && (
                    <button
                      type="button"
                      onClick={addSection}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#ad4527] hover:underline"
                    >
                      <Plus className="h-4 w-4" />
                      Add another section
                    </button>
                  )}
                  <p className="text-xs text-slate">L-shaped compound? Split it into rectangles.</p>
                </div>
              </div>
            )}

            <fieldset className="mt-6">
              <legend className="text-sm font-medium text-charcoal">Extra for cuts &amp; breakage</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {ALLOWANCES.map((option) => (
                  <label key={option.percent} className={allowancePill}>
                    <input
                      type="radio"
                      name={`${uid}-allowance`}
                      checked={allowance === option.percent}
                      onChange={() => setAllowance(option.percent)}
                      className="sr-only"
                    />
                    {option.label}
                    {option.hint && <span className="ml-1 font-normal opacity-70">· {option.hint}</span>}
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          {/* BLOCKS: the catalogue price list doubles as the picker */}
          <fieldset>
            <legend className="font-display text-lg font-bold text-charcoal">
              <span className="mr-2 text-rust">2</span>Pick your block
            </legend>
            <p className="mt-1 text-sm text-slate">
              {priced
                ? `Each block is priced for your ${sqm(orderArea)}.`
                : "Prices are per square metre. Enter your area to see the total for each block."}
            </p>

            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-charcoal/10 pb-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">Ordinary shape cabro</h4>
              <span className="hidden text-xs text-slate sm:inline">Choose a thickness</span>
            </div>
            {/* Rows like the 3D list on phones, three tiles side by side from sm up */}
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
              {ordinary.map((b) => (
                <label
                  key={b.id}
                  className={`${blockChoice} flex items-center gap-3 p-2 pr-3.5 sm:flex-col sm:items-stretch sm:gap-0 sm:p-0`}
                >
                  <input
                    type="radio"
                    name={`${uid}-block`}
                    checked={blockId === b.id}
                    onChange={() => setBlockId(b.id)}
                    className="sr-only"
                  />
                  <CheckBadge />
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg sm:h-20 sm:w-auto sm:rounded-b-none sm:rounded-t-[11px]">
                    <Image src={b.image} alt="" fill sizes="(max-width: 640px) 56px, 200px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1 sm:px-3 sm:pt-2.5 sm:pb-2.5">
                    <span className="block font-display text-base font-bold leading-tight text-charcoal sm:text-lg">
                      {b.thicknessMm}mm
                    </span>
                    <span className="block text-xs text-slate">{kes(b.pricePerM2)} / m²</span>
                  </span>
                  {priced && (
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-charcoal sm:-mt-1 sm:px-3 sm:pb-3">
                      {kes(costOf(b))}
                    </span>
                  )}
                </label>
              ))}
            </div>

            <div className="mt-8 flex items-baseline justify-between gap-4 border-b border-charcoal/10 pb-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">3D paving blocks</h4>
              <span className="text-xs text-slate">All 60mm</span>
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {threeD.map((b) => (
                <label key={b.id} className={`${blockChoice} flex items-center gap-3 p-2 pr-3.5`}>
                  <input
                    type="radio"
                    name={`${uid}-block`}
                    checked={blockId === b.id}
                    onChange={() => setBlockId(b.id)}
                    className="sr-only"
                  />
                  <CheckBadge />
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                    <Image src={b.image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-charcoal">{b.short}</span>
                    <span className="block text-xs text-slate">{kes(b.pricePerM2)} / m²</span>
                  </span>
                  {priced && (
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-charcoal">{kes(costOf(b))}</span>
                  )}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* RECEIPT */}
        <aside
          aria-labelledby={`${uid}-estimate`}
          className="rounded-2xl bg-charcoal p-5 text-white shadow-xl shadow-charcoal/20 sm:p-6 lg:sticky lg:top-28"
        >
          <p id={`${uid}-estimate`} className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rust-light">
            Your estimate
          </p>

          <div className="mt-4 flex items-center gap-3">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/15">
              <Image src={block.image} alt="" fill sizes="48px" className="object-cover" />
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold leading-snug">{block.name}</p>
              <p className="text-xs text-white/60">{block.thicknessMm}mm thick</p>
            </div>
          </div>

          <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm">
            {receiptRows.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4">
                <dt className="text-white/60">{label}</dt>
                <dd className="font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 border-t border-dashed border-white/20 pt-4">
            <p className="text-xs text-white/60">Estimated block cost</p>
            <output className="relative mt-1 block h-10 overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={priced ? estimate : "empty"}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className={`block font-display font-extrabold ${
                    priced ? "text-3xl" : "pt-1.5 text-lg text-white/45"
                  }`}
                >
                  {priced ? kes(estimate) : "Enter your area"}
                </motion.span>
              </AnimatePresence>
            </output>
          </div>

          <p className="mt-3 text-xs leading-5 text-white/55">
            Blocks only, at catalogue prices. Delivery from our Kiambu yard and installation are quoted for your
            site.
          </p>

          <div className="mt-5 grid gap-2.5">
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rust px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ad4527]"
            >
              <MessageCircle className="h-4 w-4" />
              {priced ? "Send this estimate on WhatsApp" : "Ask about this block"}
            </a>
            <Link
              href={quoteHref}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Get a delivered or installed quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </aside>
      </div>
    </MotionConfig>
  );
}
