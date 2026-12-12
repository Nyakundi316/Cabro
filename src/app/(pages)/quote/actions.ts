"use server";

import { site, whatsappLink } from "@/site.config";
import { QUOTE_NEEDS, type QuoteResult } from "@/lib/quote-request";

// Ported from premiumcabro.com. Quote requests are emailed through Resend (resend.com). Set:
//   RESEND_API_KEY    required. Without it the visitor is offered WhatsApp instead.
//   QUOTE_EMAIL_TO    optional, defaults to site.email
//   QUOTE_EMAIL_FROM  optional. Resend's test sender only delivers to the address
//                     that owns the Resend account; once the domain is verified
//                     there, use e.g. "Nairobi Cabros <quotes@your-domain>".
const TEST_SENDER = `${site.name} Website <onboarding@resend.dev>`;

const SOURCE_NAMES: Record<string, string> = {
  quote_page: "quote page",
  homepage: "homepage",
  contact_page: "contact page",
};

const SIZE_LABELS = { area: "Area", quantity: "Quantity", description: "Details" } as const;

const singleLine = (value: FormDataEntryValue | null, max: number) =>
  String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

// 0712 345 678, +254 712 345 678 and 712345678 all become 254712345678 for tel: / wa.me links.
function internationalNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("0")) return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  return digits;
}

export async function sendQuoteRequest(formData: FormData): Promise<QuoteResult> {
  const need = QUOTE_NEEDS.find((option) => option.id === formData.get("need"));
  const name = singleLine(formData.get("name"), 80);
  const phone = singleLine(formData.get("phone"), 30);
  const location = singleLine(formData.get("location"), 120);
  const email = singleLine(formData.get("email"), 120);
  const firstName = name.split(" ")[0];

  // People never see this field, bots fill it in. Let them think it worked.
  if (singleLine(formData.get("company_website"), 100)) {
    return { status: "sent", firstName, photosUrl: `https://wa.me/${site.whatsapp}` };
  }

  const phoneDigits = phone.replace(/\D/g, "").length;
  if (!need) return { status: "invalid", message: "Choose what you need a price for." };
  if (location.length < 2) return { status: "invalid", message: "Tell us where the site is. An estate or town is enough." };
  if (name.length < 2) return { status: "invalid", message: "Add your name so we know who to ask for." };
  if (phoneDigits < 9 || phoneDigits > 15) {
    return { status: "invalid", message: "That phone number looks incomplete. Try it like 0712 345 678." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "invalid", message: "That email doesn't look right. Fix it or leave it blank." };
  }

  const rows = (
    [
      ["Product", need.label],
      [SIZE_LABELS[need.sizedBy], singleLine(formData.get("size"), 120)],
      ["Pattern", singleLine(formData.get("pattern"), 60)],
      ["Site location", location],
      ["Name", name],
      ["Phone", phone],
      ["Email", email],
      ["Note", String(formData.get("note") ?? "").trim().slice(0, 1500)],
    ] as [string, string][]
  ).filter(([, value]) => value);

  const summary = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const fallback: QuoteResult = {
    status: "failed",
    whatsappUrl: whatsappLink(`Hello ${site.name}, I would like a quotation.\n${summary}`),
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[quote] RESEND_API_KEY is not set, so the request was not emailed. Visitor was offered WhatsApp.");
    return fallback;
  }

  const number = internationalNumber(phone);
  const sentFrom = SOURCE_NAMES[String(formData.get("source"))] ?? "website";
  const button = "display:inline-block;margin:0 8px 8px 0;padding:10px 18px;border-radius:999px;font-weight:700;text-decoration:none";
  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 18px 6px 0;color:#5f6264;vertical-align:top;white-space:nowrap">${label}</td>` +
        `<td style="padding:6px 0;font-weight:600">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.QUOTE_EMAIL_FROM || TEST_SENDER,
        to: [process.env.QUOTE_EMAIL_TO || site.email],
        reply_to: email || undefined,
        subject: `Quote request: ${need.label}, ${location} (${name})`,
        text: `New quote request from the ${sentFrom}.\n\n${summary}\n\nCall: +${number}\nWhatsApp: https://wa.me/${number}`,
        html:
          `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1f2326">` +
          `<p style="margin:0 0 14px">New quote request from the ${sentFrom}.</p>` +
          `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${tableRows}</table>` +
          `<p style="margin:22px 0 0">` +
          `<a href="tel:+${number}" style="${button};background:#c1502e;color:#ffffff">Call ${escapeHtml(firstName)}</a>` +
          `<a href="https://wa.me/${number}" style="${button};background:#1f2326;color:#ffffff">WhatsApp</a>` +
          `</p></div>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`[quote] Resend refused the email (${response.status}): ${await response.text()}`);
      return fallback;
    }
  } catch (error) {
    console.error("[quote] Could not reach Resend:", error);
    return fallback;
  }

  return {
    status: "sent",
    firstName,
    photosUrl: whatsappLink(
      `Hello ${site.name}, I've just sent a quote request (${need.label}, ${location}). Here are photos of the site:`,
    ),
  };
}
