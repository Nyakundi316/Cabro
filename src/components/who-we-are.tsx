"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Factory, Target, Award, CheckCircle2 } from "lucide-react";

// Ported from premiumcabro.com's homepage, recoloured to this site's palette

type TabId = "overview" | "mission" | "values";

const tabs: {
  id: TabId;
  label: string;
  icon: typeof Factory;
  title: string;
  body: string;
  chips: string[];
}[] = [
  {
    id: "overview",
    label: "Overview",
    icon: Factory,
    title: "Concrete products for practical site requirements.",
    body: "We offer cabro and related concrete products for residential, commercial and heavier-traffic applications, with guidance on profiles, thickness and site suitability.",
    chips: ["Multiple profiles", "60mm & 80mm", "Application guidance"],
  },
  {
    id: "mission",
    label: "Our Mission",
    icon: Target,
    title: "Built for long-term performance on real projects.",
    body: "We focus on paving solutions that reduce maintenance pressure over time while improving installation consistency, surface appearance, and overall durability across residential and commercial work.",
    chips: ["Long-lasting", "Low maintenance", "Reliable output"],
  },
  {
    id: "values",
    label: "Our Values",
    icon: Award,
    title: "Clear standards, honest process, practical guidance.",
    body: "We believe strong product quality comes from material discipline, transparent production, and practical guidance on pattern choice, block thickness, and site suitability before installation begins.",
    chips: ["Clear standards", "Expert guidance", "Trusted process"],
  },
];

const chip = "rounded-full border border-rust/20 bg-rust/5 px-3 text-xs font-medium";

export function WhoWeAre() {
  const [active, setActive] = useState<TabId>("overview");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <section className="bg-sand/40 py-16 lg:py-24">
      <div className="shell grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <span className="mb-4 inline-block text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
            Who We Are
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
            Engineered excellence in concrete solutions
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-slate">
            Premium cabro solutions crafted for uniformity, durability, and clean finishing across residential,
            commercial, and industrial projects.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Uniform density", "Sharp edges", "Refined finish", "Easy installation"].map((label) => (
              <span key={label} className={`${chip} py-1.5`}>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl"
          >
            <div className="relative h-[260px] sm:h-[320px]">
              <Image
                src="/images/products/cabro/Hero2.jpeg"
                alt="Cabro paving blocks installation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-5">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-ink">
                  <CheckCircle2 size={13} className="text-accent" />
                  Product range
                </div>
                <p className="text-base font-semibold text-white">Cabro for different site uses</p>
                <p className="mt-0.5 text-xs text-white/75">Factory-cured · Machine-formed · Uniform finish</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-sand bg-surface p-2">
            {tabs.map((tab) => {
              const isActive = tab.id === active;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                    isActive ? "border-rust/30 bg-rust/8" : "border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        isActive ? "bg-surface text-accent" : "bg-cream text-grey"
                      }`}
                    >
                      <Icon size={15} />
                    </div>
                    <span className="text-sm font-semibold">{tab.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-sand bg-surface p-5"
          >
            <h3 className="font-display text-lg font-bold">{current.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate">{current.body}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {current.chips.map((label) => (
                <span key={label} className={`${chip} py-1`}>
                  {label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
