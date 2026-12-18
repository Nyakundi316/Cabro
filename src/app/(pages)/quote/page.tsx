import Link from "next/link";
import { Clock, MessageCircle, Phone } from "lucide-react";
import { QuoteForm } from "@/components/quote-form";
import { SITE, whatsappLink } from "@/lib/site";

const NEXT_STEPS = [
  "We call to confirm a few details about the site.",
  "If the job needs it, we book a site visit.",
  "You get a written quote covering materials, labour and transport.",
];

export default function QuotePage() {
  return (
    <div className="bg-linen pb-16 pt-10 md:pt-14">
      <header className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
          Free quotation · no obligation
        </p>
        <h1 className="font-display mt-3 text-3xl font-extrabold leading-[1.1] text-ink md:text-[2.6rem]">
          Get a free cabro quote
          <span className="block text-accent-deep">in under a minute.</span>
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-copy-muted">
          Pick what you need, tell us where the site is and leave a number. It goes straight to our team&apos;s inbox
          and we call you back with a price.
        </p>
      </header>

      <div className="mx-auto mt-8 grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-14">
        <div className="rounded-2xl border border-sand bg-surface p-5 shadow-sm sm:p-7">
          <QuoteForm source="quote_page" />
        </div>

        <aside className="space-y-8">
          <div className="rounded-2xl bg-charcoal p-6 text-white">
            <h2 className="font-display text-base font-semibold">Rather talk it through?</h2>
            <p className="mt-2 text-sm leading-6 text-white/65">
              Call or WhatsApp and we&apos;ll help you measure the area and pick the right blocks.
            </p>
            <div className="mt-5 grid gap-2.5">
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-rust px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-105"
              >
                <Phone className="h-4 w-4" />
                {SITE.phoneDisplay}
              </a>
              <a
                href={whatsappLink("Hello Nairobi Cabros, I'd like help putting together a quotation.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/55">
              <Clock className="h-3.5 w-3.5" />
              Mon–Sat, 8am–5pm
            </p>
          </div>

          <div className="px-1">
            <h2 className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-slate">What happens next</h2>
            <ol className="mt-4 space-y-3.5">
              {NEXT_STEPS.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-6 text-copy-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rust/20 text-[11px] font-bold text-accent-deep">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>

      <p className="mx-auto mt-12 max-w-6xl px-4 text-sm text-slate sm:px-6">
        Want to see our work first?{" "}
        <Link href="/projects" className="font-medium text-accent-deep hover:underline">
          Browse finished projects
        </Link>
      </p>
    </div>
  );
}
