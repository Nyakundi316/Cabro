import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-[#f3ece1] px-4 py-24 text-center text-charcoal">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ad4527]">Page not found</p>
      <h1 className="font-display mt-4 text-4xl font-bold">We could not find that Nairobi Cabros page</h1>
      <p className="mx-auto mt-4 max-w-xl text-[#4f5356]">The address may have changed. Browse our cabro products or request help for your project.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/products/cabro" className="rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white">View cabro blocks</Link>
        <Link href="/quote" className="rounded-full bg-rust px-6 py-3 text-sm font-semibold text-white">Request a quotation</Link>
      </div>
    </main>
  );
}
