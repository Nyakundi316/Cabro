import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const photos = [
  { src: "/images/Retaining Walls.png", caption: "Tiered retaining work that supports sloped ground while creating cleaner, usable landscape levels." },
  { src: "/images/kerbs erosion control.png", caption: "Concrete edge and erosion-control detailing designed to help stabilise landscaped site boundaries." },
];

export default function RetainingWallsPage() {
  return (
    <main className="min-h-screen bg-white py-14 text-charcoal sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ad4527]">Retaining solutions gallery</p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">Practical support for slopes and landscaped compounds</h1>
        <p className="mt-4 max-w-3xl leading-7 text-[#4f5356]">Retaining requirements depend on ground conditions, height, drainage and loading. These images show the type of clean, structured finish available; request a site-specific assessment before choosing a solution.</p>
        <section id="product-gallery" className="mt-12 grid gap-6 md:grid-cols-2">
          {photos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-2xl border border-sand bg-[#f3ece1] shadow-sm">
              <div className="relative aspect-[4/3]"><Image src={photo.src} alt={photo.caption} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" /></div>
              <figcaption className="p-5 text-sm leading-6 text-[#3d4246]">{photo.caption}</figcaption>
            </figure>
          ))}
        </section>
        <Link href="/quote?product=retaining-wall-products" className="mt-10 inline-flex items-center gap-2 rounded-full bg-rust px-6 py-3 font-semibold text-white hover:bg-rust">Discuss your site <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </main>
  );
}
