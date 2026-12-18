import { Phone, MessageCircle } from "lucide-react";
import { QuoteForm } from "@/components/quote-form";
import { site } from "@/site.config";

// Ported from premiumcabro.com's homepage, recoloured to this site's palette

export function RequestQuote() {
  return (
    <section className="py-16 lg:py-24">
      <div className="shell">
        <div className="mb-10 max-w-xl">
          <span className="mb-4 inline-block text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
            Get a Quote
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
            Request a free cabro & concrete quote
          </h2>
          <p className="mt-3 text-base text-slate">
            Four quick answers and it lands in our inbox. We call you back with a price.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="rounded-2xl border border-sand bg-surface p-6 shadow-sm sm:p-8">
            <QuoteForm source="homepage" />
          </div>

          <div className="rounded-2xl bg-charcoal p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-white">Before you request a quote</h3>

            <p className="mt-3 text-sm leading-7 text-white/60">
              Our team provides accurate quotations for cabro paving, culverts, kerbs and fencing posts across Nairobi,
              Kiambu and nearby regions.
            </p>
            <p className="mt-3 text-sm leading-7 text-white/60">
              Not sure of the size? Pick a rough range and we will confirm it with you. Site photos on WhatsApp help us
              price faster.
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 text-xs font-medium tracking-wider text-white/40 uppercase">For urgent assistance</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`tel:${site.phone.e164}`}
                  className="inline-flex items-center gap-2 rounded-full bg-rust px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ad4527]"
                >
                  <Phone size={14} />
                  {site.phone.display}
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  <MessageCircle size={14} />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
