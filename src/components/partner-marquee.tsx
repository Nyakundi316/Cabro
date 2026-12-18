import Image from "next/image";

// `display` is each logo's on-screen height, tuned by eye so a wide wordmark and a round badge
// carry the same weight; width/height are the file's own pixels. Premium's is drawn white and
// yellow, so it keeps a charcoal plate or the cream page would swallow it. Dark mode turns that
// around: Premium stands on its own, and the rest have dark ink, so they're inverted with the hue
// spun back (reds stay red, the lettering goes pale).
const partners = [
  { name: "Premium Concrete PM", file: "premium-concrete-pm", width: 480, height: 152, display: 30, plate: true },
  { name: "Transnamic", file: "transnamic", width: 287, height: 78, display: 30 },
  { name: "Onda Concrete", file: "onda", width: 125, height: 116, display: 46 },
  { name: "Dasehn Group", file: "dasehn", width: 256, height: 95, display: 38 },
];

// One reel is the set twice, enough to cover a laptop screen; min-w-full stretches it on
// anything wider. Two reels sliding by their own width make the loop.
const reel = [...partners, ...partners];

export function PartnerMarquee() {
  return (
    <section aria-labelledby="partners-title" className="overflow-x-clip pt-12 pb-10 md:pt-16 md:pb-14">
      <h2 id="partners-title" className="shell mb-5 text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
        Partners &amp; clients
      </h2>

      <div className="group flex overflow-hidden py-3 [--logo-scale:0.78] motion-reduce:overflow-x-auto md:[--logo-scale:1]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0 || undefined}
            className={`flex min-w-full shrink-0 animate-marquee items-center justify-around group-hover:[animation-play-state:paused] motion-reduce:animate-none ${copy > 0 ? "motion-reduce:hidden" : ""}`}
          >
            {reel.map((logo, i) => {
              const echo = copy > 0 || i >= partners.length;
              const img = (
                <Image
                  src={`/images/partners/${logo.file}.png`}
                  alt={echo ? "" : logo.name}
                  width={Math.round((logo.display * logo.width) / logo.height)}
                  height={logo.display}
                  style={{ height: `calc(${logo.display}px * var(--logo-scale))` }}
                  className={logo.plate ? "w-auto" : "w-auto dark:invert dark:hue-rotate-180"}
                  // off-screen copies would otherwise pop in mid-scroll; it's the same four small files
                  loading="eager"
                />
              );
              return (
                <li key={i} aria-hidden={(echo && copy === 0) || undefined} className="shrink-0 px-7 md:px-12">
                  {logo.plate ? <span className="block rounded-md bg-charcoal px-3 py-1.5 md:px-3.5 md:py-2 dark:bg-transparent">{img}</span> : img}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </section>
  );
}
