"use client";

import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Home, Building2, Truck, Check } from "lucide-react";
import { motion } from "framer-motion";

// Ported from premiumcabro.com's homepage. Its list runs to twelve products but the
// homepage only ever shows the first three, so only those came across.

type Product = {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  href: string;
  galleryHref: string;
  Icon: LucideIcon;
  features: string[];
};

const products: Product[] = [
  {
    id: "cabro",
    name: "Cabro Paving Blocks",
    tag: "60mm · 80mm · 3D Decorative",
    description: "Machine-vibro compacted cabro blocks for homes, estates, malls and industrial yards.",
    image: "/images/3D-uni-Cabro-blocks-in-Kenya.jpg",
    imageAlt: "Premium 3D interlocking cabro paving blocks in a modern geometric layout",
    imageCaption: "Give every entrance a premium finish with durable cabro made for daily traffic.",
    href: "/products/cabro",
    galleryHref: "/products/cabro#cabro-gallery",
    Icon: Home,
    features: ["Weather-resistant", "Low maintenance", "Many patterns", "Heavy-duty"],
  },
  {
    id: "culverts",
    name: "Reinforced Concrete Culverts",
    tag: "300mm – 1200mm",
    description: "Heavy-duty culverts designed for road drainage, stormwater and estate access roads.",
    image: "/images/reinforce concrete culvert.png",
    imageAlt: "Reinforced concrete culvert pipes prepared for drainage installation",
    imageCaption: "Keep roads and compounds protected with dependable, high-capacity drainage solutions.",
    href: "/products/culverts",
    galleryHref: "/products/culverts#product-gallery",
    Icon: Truck,
    features: ["Steel-reinforced", "Durable", "Various sizes", "Easy installation"],
  },
  {
    id: "fence-posts",
    name: "Concrete Fencing Posts",
    tag: "6ft – 10ft",
    description: "Straight, termite-proof posts ideal for plots, farms, estates and commercial fencing.",
    image: "/images/fence.png",
    imageAlt: "Concrete fencing posts installed along a secure property boundary",
    imageCaption: "Build a stronger perimeter with low-maintenance posts that outlast timber.",
    href: "/products/fencing-posts",
    galleryHref: "/products/fencing-posts#product-gallery",
    Icon: Building2,
    features: ["Termite-proof", "Low maintenance", "Various heights", "Weather-resistant"],
  },
];

export function CoreProducts() {
  return (
    // clipped so the side-slide entrances can't push a sideways scrollbar onto phones
    <section className="overflow-x-clip bg-sand/40 py-16 lg:py-24">
      <div className="shell">
        <div className="mb-14 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/Driveways.png"
                alt="Concrete paving installation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-black/20 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="mb-4 inline-block text-[11px] font-semibold tracking-[0.2em] text-rust uppercase">
              Our Products
            </span>
            <h2 className="font-display text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
              Precision concrete products made in Kenya
            </h2>
            <p className="mt-4 text-base leading-7 text-charcoal/75">
              We supply durable, well-finished concrete products for residential, commercial and industrial projects
              across Kenya.
            </p>

            <div className="mt-6 space-y-2.5">
              {[
                "Factory-direct pricing (no middlemen)",
                "Consistent production & quality checks",
                "Nationwide delivery support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rust/10 text-rust">
                    <Check size={14} />
                  </div>
                  <span className="text-sm text-charcoal/85">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-rust px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ad4527]"
            >
              Explore All Products
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <Link
                href={product.galleryHref}
                aria-label={`View more ${product.name} images`}
                className="relative block h-52 overflow-hidden sm:h-56"
              >
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/65 to-transparent px-4 pt-12 pb-4 text-left">
                  <p className="text-xs leading-5 font-medium text-white sm:text-sm">{product.imageCaption}</p>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-lg bg-sand/40 px-2.5 py-1">
                    <product.Icon size={14} className="text-slate" />
                    <span className="text-[11px] font-medium text-slate">Product</span>
                  </div>
                  <span className="rounded-full bg-rust px-2.5 py-1 text-[11px] font-semibold text-white">
                    {product.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate">{product.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {product.features.map((f) => (
                    <span key={f} className="rounded-md bg-sand/40 px-2 py-1 text-[11px] text-charcoal/75">
                      {f}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-sand pt-4">
                  <Link
                    href={product.href}
                    className="flex items-center gap-1.5 text-sm font-semibold text-rust transition-colors hover:text-[#ad4527]"
                  >
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-rust px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ad4527]"
          >
            View More Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
