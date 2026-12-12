import Link from "next/link";
import { HeroVideo } from "@/components/hero-video";
import { quoteNeeds, site } from "@/site.config";

const dir = "/assets/higgsfield";
const still = `${dir}/hero-cabro-driveway-golden-hour`;
const srcSet = (widths: number[], variant: string, ext: string) =>
  widths.map((w) => `${still}${variant}-${w}.${ext} ${w}w`).join(", ");

const wide = [1280, 1920, 2560, 3840];
const tall = [750, 1080];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="relative isolate flex min-h-[38rem] flex-col text-white md:min-h-[clamp(34rem,60vw,44rem)]">
        <picture>
          <source media="(max-width: 47.99rem)" type="image/avif" srcSet={srcSet(tall, "-portrait", "avif")} sizes="100vw" />
          <source media="(max-width: 47.99rem)" type="image/webp" srcSet={srcSet(tall, "-portrait", "webp")} sizes="100vw" />
          <source type="image/avif" srcSet={srcSet(wide, "", "avif")} sizes="100vw" />
          <img
            src={`${still}-1920.webp`}
            srcSet={srcSet(wide, "", "webp")}
            sizes="100vw"
            width={1920}
            height={1075}
            fetchPriority="high"
            alt="Low view of a freshly laid grey and charcoal interlocking cabro driveway at sunset, with a house on the left and acacia trees behind the gate."
            className="absolute inset-0 -z-20 size-full object-cover md:object-[50%_55%]"
          />
        </picture>
        <HeroVideo
          poster={`${still}-1920.webp`}
          webm={`${still}-slide-720.webm`}
          mp4={`${still}-slide-720.mp4`}
        />
        <div className="hero-shade absolute inset-0 -z-10" />

        <div className="shell mt-auto grid gap-4 pt-28 pb-[5.75rem] md:gap-5 md:pb-28">
          <p className="text-[0.8rem] font-semibold tracking-[0.09em] text-white/80 uppercase">
            Cabro supply and installation · Nairobi
          </p>
          <h1
            id="hero-title"
            className="max-w-[13ch] font-display text-[clamp(2.5rem,6.4vw,5rem)] leading-[0.97] font-extrabold tracking-[-0.035em] text-balance"
          >
            Cabro paving, laid properly.
          </h1>
          <p className="max-w-[40ch] text-[1.03rem] text-white/90 md:text-lg">
            Driveways, compounds and parking areas paved with 60&nbsp;mm and 80&nbsp;mm cabro, from the base up.
          </p>
          <div className="mt-1.5 flex flex-wrap items-end gap-x-8 gap-y-4">
            <Link
              href="/quote"
              className="rounded-[10px] bg-rust px-5 py-3.5 font-semibold text-white transition-colors hover:bg-[#ad4527]"
            >
              Get a quote
            </Link>
            <a href={`tel:${site.phone.e164}`} className="group grid gap-px">
              <span className="text-[0.8rem] text-white/75">Call or WhatsApp</span>
              <span className="justify-self-start border-b-2 border-rust font-display text-[1.75rem] leading-tight font-extrabold tracking-[-0.01em] group-hover:border-white">
                {site.phone.display}
              </span>
            </a>
          </div>
        </div>
      </div>

      <QuoteStarter />
    </section>
  );
}

// Two quick answers, then the full form on /quote picks them up from the URL
function QuoteStarter() {
  const field =
    "grid gap-0.5 border-sand px-[1.125rem] py-3 text-xs font-semibold text-slate focus-within:ring-2 focus-within:ring-rust focus-within:ring-inset md:px-6 md:py-3.5";
  const control = "bg-transparent py-0.5 text-base font-medium text-charcoal outline-none placeholder:text-slate";

  return (
    <div className="shell relative z-10 -mt-14">
      <form
        action="/quote"
        method="get"
        aria-label="Start a quote"
        className="grid overflow-hidden rounded-2xl bg-cream shadow-[0_22px_44px_-22px_rgb(0_0_0/0.5)] md:grid-cols-[1fr_1fr_auto]"
      >
        <label className={`${field} border-b md:border-r md:border-b-0`}>
          What do you need?
          <select name="need" defaultValue={quoteNeeds[0]} className={control}>
            {quoteNeeds.map((need) => (
              <option key={need}>{need}</option>
            ))}
          </select>
        </label>
        <label className={`${field} border-b md:border-b-0`}>
          Where is the site?
          <input
            name="site"
            placeholder="Estate or town"
            autoComplete="address-level2"
            list={site.areas.length ? "service-areas" : undefined}
            className={control}
          />
          {site.areas.length > 0 && (
            <datalist id="service-areas">
              {site.areas.map((area) => (
                <option key={area} value={area} />
              ))}
            </datalist>
          )}
        </label>
        <button
          type="submit"
          className="m-2 rounded-[10px] bg-rust px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#ad4527]"
        >
          Get my quote
        </button>
      </form>
    </div>
  );
}
