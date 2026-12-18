"use client";

import { ClipboardList, CheckCircle, PhoneCall, Truck, Hammer, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// Ported from premiumcabro.com's homepage, recoloured to this site's palette

const steps = [
  {
    id: 1,
    title: "Site Visit & Assessment",
    desc: "Our team visits your site to measure the area, understand soil conditions, and discuss design preferences.",
    icon: ClipboardList,
  },
  {
    id: 2,
    title: "Product Selection",
    desc: "Choose from our wide range of cabro, cobblestone, hexagon, trihex and industrial paving blocks.",
    icon: CheckCircle,
  },
  {
    id: 3,
    title: "Quotation & Approval",
    desc: "We prepare a detailed quote covering materials, labour, delivery, and installation timeline.",
    icon: PhoneCall,
  },
  {
    id: 4,
    title: "Manufacturing & Delivery",
    desc: "Your paving blocks are machine-pressed, cured, and delivered directly to the site.",
    icon: Truck,
  },
  {
    id: 5,
    title: "Professional Installation",
    desc: "Our trained installers prepare the base, compact the surface, lay the cabro, and apply edge restraints.",
    icon: Hammer,
  },
];

export function HowItWorks() {
  return (
    <section className="relative bg-charcoal py-16 lg:py-24">
      <div className="shell">
        <motion.div
          className="mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-block text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
            Our Process
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-base leading-7 text-white/60">
            Here&apos;s exactly what happens after you contact us — no surprises, no hidden costs.
          </p>
        </motion.div>

        {/* Phones swipe through the steps; wider screens get the grid */}
        <div className="-mx-[clamp(1.125rem,4vw,2.75rem)] px-[clamp(1.125rem,4vw,2.75rem)] sm:hidden">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none]">
            {steps.map(({ id, title, desc, icon: Icon }) => (
              <div key={id} className="min-w-[80%] snap-start rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rust/20 text-accent">
                    <Icon size={20} />
                  </div>
                  <span className="text-xs font-medium text-white/40">{id}/5</span>
                </div>
                <h3 className="font-display text-base font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {steps.map(({ id, title, desc, icon: Icon }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="group rounded-2xl border border-white/8 bg-white/[0.04] p-6 transition-all hover:border-white/15 hover:bg-white/[0.07]"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rust/18 text-accent transition-transform group-hover:scale-105">
                  <Icon size={22} />
                </div>
                <span className="text-xs font-medium text-white/35">Step {id}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/50">{desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products/cabro"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-white"
          >
            View cabro options <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      {/* ends on Who We Are's bg-sand/40 over cream, so there's no seam. In dark mode the two
          sections are already within a shade of each other, and this band keeps the light palette */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-16 bg-linear-to-b from-transparent to-linen dark:hidden" />
    </section>
  );
}
