"use client";

import { startTransition, useActionState, useState, useSyncExternalStore, type FormEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, Check, Loader2, MessageCircle, Phone, Plus, X } from "lucide-react";
import { sendQuoteRequest } from "@/app/(pages)/quote/actions";
import { AREA_SIZES, QUOTE_NEEDS, type QuoteResult } from "@/lib/quote-request";
import { site } from "@/site.config";

// Ported from premiumcabro.com, recoloured. Its GA/Meta lead events were left out:
// this site doesn't load either yet.

type QuoteSource = "quote_page" | "homepage" | "contact_page";

// Product, pattern and location pages link here with ?product=, ?pattern= or ?location=.
// The cabro calculator also sends ?size= with one of the AREA_SIZES buckets.
const PRODUCT_LINKS: Record<string, { need: string; detail?: string }> = {
  cabro: { need: "cabro-installed" },
  "retaining-wall-products": { need: "other", detail: "Retaining wall" },
};

function readPrefill(search: string) {
  const params = new URLSearchParams(search);
  const product = params.get("product") ?? "";
  const pattern = params.get("pattern")?.trim().slice(0, 60) || null;
  const size = params.get("size");
  const link =
    PRODUCT_LINKS[product] ?? (QUOTE_NEEDS.some((option) => option.id === product) ? { need: product } : null);

  return {
    need: link?.need ?? (pattern ? "cabro-installed" : null),
    detail: link?.detail ?? "",
    location: params.get("location")?.trim().slice(0, 120) ?? "",
    pattern,
    size: size && AREA_SIZES.includes(size) ? size : null,
  };
}

// The query string can't change under a mounted form, so there's nothing to subscribe to.
// The server renders without it and the real values land right after hydration.
const noSubscription = () => () => {};
const browserSearch = () => window.location.search;
const serverSearch = () => "";

const focusOnMount = (node: HTMLElement | null) => node?.focus();

const needChip =
  "group relative flex min-h-12 cursor-pointer items-center rounded-xl border border-charcoal/20 px-3.5 py-2.5 text-sm font-medium text-charcoal/85 transition-colors hover:border-charcoal/40 has-checked:border-rust has-checked:bg-rust/10 has-checked:text-charcoal has-focus-visible:ring-2 has-focus-visible:ring-rust/50";
const sizePill =
  "cursor-pointer rounded-full border border-charcoal/20 px-4 py-2 text-sm text-charcoal/85 transition-colors hover:border-charcoal/40 has-checked:border-rust has-checked:bg-rust has-checked:font-semibold has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-rust/50";
const field =
  "mt-1.5 block w-full rounded-xl border border-charcoal/25 bg-white px-4 py-3 text-base text-charcoal outline-none transition placeholder:text-grey focus:border-rust focus:ring-2 focus:ring-rust/25 sm:text-sm";
const question = "text-sm font-medium text-charcoal";
const optional = "ml-1.5 text-xs font-normal text-slate";

export function QuoteForm({ source }: { source: QuoteSource }) {
  const prefill = readPrefill(useSyncExternalStore(noSubscription, browserSearch, serverSearch));
  const [pickedNeed, setPickedNeed] = useState<string | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [patternDropped, setPatternDropped] = useState(false);

  const [result, dispatch, sending] = useActionState(
    async (_previous: QuoteResult, formData: FormData | null): Promise<QuoteResult> =>
      formData ? sendQuoteRequest(formData) : { status: "idle" },
    { status: "idle" },
  );

  const need = QUOTE_NEEDS.find((option) => option.id === (pickedNeed ?? prefill.need));
  const pattern = patternDropped ? null : prefill.pattern;

  // Submitting through onSubmit rather than <form action> stops React from clearing
  // the fields when the server sends back a validation message.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => dispatch(formData));
  }

  function startOver() {
    setPickedNeed(null);
    setLocation(null);
    startTransition(() => dispatch(null));
  }

  if (result.status === "sent") {
    return (
      <MotionConfig reducedMotion="user">
        <div ref={focusOnMount} tabIndex={-1} role="status" className="py-2 outline-none sm:py-4">
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-rust text-white"
          >
            <Check className="h-6 w-6" strokeWidth={2.5} />
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4, ease: "easeOut" }}
          >
            <h3 className="mt-5 font-display text-xl font-bold">
              Thanks{result.firstName && ` ${result.firstName}`}, your request is with our team.
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-charcoal/75">
              We&apos;ll call you during working hours (Mon–Sat, 8am–5pm) to confirm a few details and give you a
              price.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <a
              href={result.photosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 px-5 py-2.5 text-sm font-semibold transition hover:border-rust"
            >
              <MessageCircle className="h-4 w-4 text-whatsapp" />
              Send site photos on WhatsApp
            </a>
            <button
              type="button"
              onClick={startOver}
              className="text-sm text-slate underline-offset-4 transition hover:text-charcoal hover:underline"
            >
              Send another request
            </button>
          </motion.div>
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <form onSubmit={handleSubmit} className="space-y-6">
        <input type="hidden" name="source" value={source} />
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <fieldset>
          <legend className={question}>What do you need a price for?</legend>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {QUOTE_NEEDS.map((option) => (
              <label key={option.id} className={needChip}>
                <input
                  type="radio"
                  name="need"
                  value={option.id}
                  required
                  checked={need?.id === option.id}
                  onChange={() => setPickedNeed(option.id)}
                  className="sr-only"
                />
                {option.label}
                {/* Sits on the corner so it doesn't eat label width on narrow phones. */}
                <span
                  aria-hidden
                  className="absolute -top-1.5 -right-1.5 flex h-5 w-5 scale-50 items-center justify-center rounded-full bg-rust text-white opacity-0 transition duration-200 group-has-checked:scale-100 group-has-checked:opacity-100"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <AnimatePresence initial={false} mode="wait">
          {need && (
            <motion.div
              key={need.sizedBy === "area" ? "area" : need.id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {need.sizedBy === "area" ? (
                <fieldset>
                  <legend className={question}>
                    Roughly how big is the area?<span className={optional}>optional</span>
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {AREA_SIZES.map((size) => (
                      <label key={size} className={sizePill}>
                        <input
                          type="radio"
                          name="size"
                          value={size}
                          defaultChecked={size === prefill.size}
                          className="sr-only"
                        />
                        {size}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : (
                <label className="block">
                  <span className={question}>
                    {need.sizedBy === "quantity" ? "How much do you need?" : "What do you need?"}
                    <span className={optional}>optional</span>
                  </span>
                  <input
                    name="size"
                    defaultValue={need.id === "other" ? prefill.detail : undefined}
                    placeholder={need.hint}
                    className={field}
                  />
                </label>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {pattern && (
          <p className="-mt-2 flex flex-wrap items-center gap-x-2 text-sm text-charcoal/75">
            <input type="hidden" name="pattern" value={pattern} />
            Pattern you picked:
            <span className="font-semibold text-charcoal">{pattern}</span>
            <button
              type="button"
              onClick={() => setPatternDropped(true)}
              aria-label={`Remove the ${pattern} pattern`}
              className="rounded-full p-1 text-slate transition hover:bg-black/5 hover:text-charcoal"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </p>
        )}

        <div className="space-y-4 border-t border-dashed border-charcoal/20 pt-5">
          <label className="block">
            <span className={question}>Where is the site?</span>
            <input
              name="location"
              required
              autoComplete="address-level2"
              value={location ?? prefill.location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Estate or town, e.g. Ruiru, Kamakis"
              className={field}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={question}>Your name</span>
              <input
                name="name"
                required
                minLength={2}
                autoComplete="name"
                autoCapitalize="words"
                placeholder="e.g. John Kamau"
                className={field}
              />
            </label>
            <label className="block">
              <span className={question}>Phone number</span>
              <input
                name="phone"
                type="tel"
                required
                minLength={9}
                inputMode="tel"
                autoComplete="tel"
                placeholder="07XX XXX XXX"
                className={field}
              />
            </label>
          </div>

          <details className="group/extra">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-rust [&::-webkit-details-marker]:hidden">
              <Plus className="h-4 w-4 transition-transform group-open/extra:rotate-45" />
              Add an email or a note
              <span className="text-xs font-normal text-slate">optional</span>
            </summary>
            <div className="mt-3 grid gap-4">
              <label className="block">
                <span className={question}>Email</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} />
              </label>
              <label className="block">
                <span className={question}>Anything we should know?</span>
                <textarea
                  name="note"
                  rows={3}
                  maxLength={1500}
                  placeholder="Access for lorries, preferred colour, when you'd like to start..."
                  className={`${field} resize-none`}
                />
              </label>
            </div>
          </details>
        </div>

        {result.status === "invalid" && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
            {result.message}
          </p>
        )}

        {result.status === "failed" && (
          <div role="alert" className="rounded-xl border border-amber-300/80 bg-amber-50 p-4 text-sm text-amber-950">
            <p className="font-semibold">We couldn&apos;t email your request just now.</p>
            <p className="mt-1 leading-6">
              Your answers are still here. Send them to us on WhatsApp in one tap, or call {site.phone.display}.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Send on WhatsApp
              </a>
              <a
                href={`tel:${site.phone.e164}`}
                className="inline-flex items-center gap-2 rounded-full border border-amber-900/20 px-4 py-2 text-xs font-semibold"
              >
                <Phone className="h-3.5 w-3.5" />
                Call us
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-rust px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rust/20 transition hover:bg-[#ad4527] disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending
              </>
            ) : (
              <>
                Send quote request
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
          <p className="text-xs leading-5 text-slate">
            Goes straight to our inbox. We only use your details for this quote.
          </p>
        </div>
      </form>
    </MotionConfig>
  );
}
