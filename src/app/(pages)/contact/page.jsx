// app/contact/page.jsx
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { SITE, whatsappLink, shareImage } from "@/lib/site";
import { QuoteForm } from "@/components/quote-form";

export const metadata = {
  title: "Contact & Enquiries",
  description:
    "Get in touch with Nairobi Cabros for paving block orders, quotations, site visits and product enquiries in Nairobi and Kiambu.",
  alternates: { canonical: "/contact" },
  openGraph: {
    images: [shareImage], title: "Contact & Enquiries | Nairobi Cabros",
    description:
      "Get in touch for paving block orders, quotations, site visits and product enquiries in Nairobi and Kiambu.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-28 bg-white text-charcoal">
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* HEADER */}
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-rust/10 border border-rust/20 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-rust animate-pulse" />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.22em] text-[#ad4527]">
              Talk to Nairobi Cabros
            </span>
          </span>

          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
                Let&apos;s discuss your{" "}
                <span className="text-rust">paving project.</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm md:text-base text-[#4f5356] leading-relaxed">
                Whether you need blocks only, full installation or a site visit,
                reach out and we&apos;ll guide you on block type, quantities,
                pricing and timelines.
              </p>
            </div>

            <div className="rounded-2xl border border-sand bg-[#f3ece1] px-4 py-3 text-xs md:text-sm shadow-sm">
              <p className="font-semibold text-charcoal">
                Factory & Yard – Githunguri / Kiambu
              </p>
              <p className="text-slate">
                Supplying Nairobi, Kiambu, Ruiru, Thika Road & nearby areas.
              </p>
            </div>
          </div>
        </div>

        {/* GRID: CONTACT CARD + FORM */}
        <div className="grid items-start gap-8 md:grid-cols-[1.05fr_1.1fr]">
          {/* LEFT: CONTACT DETAILS */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-sand bg-white p-6 shadow-sm">
              <h2 className="font-display text-base md:text-lg font-semibold mb-3 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-rust" />
                Reach our team
              </h2>
              <p className="text-sm text-[#4f5356] mb-4">
                Call, WhatsApp or email us and we&apos;ll respond as soon as
                possible during working hours.
              </p>

              <div className="space-y-4 text-sm">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-rust/15">
                    <Phone className="h-4 w-4 text-[#ad4527]" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate">
                      Call / WhatsApp
                    </p>
                    <a
                      href={`tel:${SITE.phone}`}
                      className="block text-sm font-semibold text-charcoal hover:text-rust"
                    >
                      {SITE.phoneDisplay}
                    </a>
                    <a
                      href={whatsappLink("Hello Nairobi Cabros, I would like help with a paving or concrete-products enquiry.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#ad4527] hover:text-rust mt-1"
                    >
                      Message on WhatsApp
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-rust/15">
                    <Mail className="h-4 w-4 text-[#ad4527]" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-sm font-semibold text-charcoal hover:text-rust"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-rust/15">
                    <MapPin className="h-4 w-4 text-[#ad4527]" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-charcoal">
                      Githunguri / Kiambu, Kenya
                    </p>
                    <p className="text-xs text-slate">
                      Factory yard supplying Nairobi, Kiambu, Ruiru, Thika
                      Road & surroundings.
                    </p>
                    <a
                      href={SITE.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#ad4527] hover:underline"
                    >
                      Get directions to the yard
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-rust/15">
                    <Clock className="h-4 w-4 text-[#ad4527]" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate">
                      Working Hours
                    </p>
                    <p className="text-sm font-semibold text-charcoal">
                      Mon – Sat: 8:00am – 5:00pm
                    </p>
                    <p className="text-xs text-slate">
                      Site visits are scheduled in advance based on availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SERVICE AREAS TAGS */}
            <div className="rounded-2xl border border-sand bg-[#f3ece1] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate mb-2">
                Main Service Areas
              </p>
              <div className="flex flex-wrap gap-2 text-[11px]">
                {[
                  "Nairobi",
                  "Kiambu",
                  "Ruiru",
                  "Thika Road",
                  "Kahawa",
                  "Githurai",
                  "Ridgeways",
                  "Garden Estate",
                  "Neighbouring areas",
                ].map((place) => (
                  <span
                    key={place}
                    className="px-3 py-1 rounded-full bg-white border border-sand text-[#3d4246]"
                  >
                    {place}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: QUOTE FORM */}
          <div className="rounded-2xl border border-sand bg-white p-6 md:p-7 shadow-sm">
            <h2 className="font-display text-base md:text-lg font-semibold mb-2">
              Get a quick quote
            </h2>
            <p className="text-sm text-[#4f5356] mb-5">
              A few taps and it lands in our inbox. We&apos;ll call you back
              with guidance or a price.
            </p>
            <QuoteForm source="contact_page" />
          </div>
        </div>
      </section>
    </main>
  );
}
