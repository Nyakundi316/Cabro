// Shared by the quote form and the sendQuoteRequest action, so the chips people
// tap and the email the team receives always describe the same thing.
// Same options as premiumcabro.com.

export type QuoteNeed = {
  id: string;
  label: string;
  sizedBy: "area" | "quantity" | "description";
  hint?: string;
};

export const QUOTE_NEEDS: QuoteNeed[] = [
  { id: "cabro-installed", label: "Cabro installation", sizedBy: "area" },
  { id: "cabro-supply", label: "Cabro blocks only", sizedBy: "area" },
  { id: "kerbs-drainage", label: "Kerbs & drainage", sizedBy: "quantity", hint: "e.g. 80 metres of road kerbs" },
  { id: "culverts", label: "Culverts", sizedBy: "quantity", hint: "e.g. 6 pieces, 600mm" },
  { id: "fencing-posts", label: "Fencing posts", sizedBy: "quantity", hint: "e.g. 120 posts" },
  { id: "concrete-blocks", label: "Concrete blocks", sizedBy: "quantity", hint: "e.g. 2,000 blocks" },
  { id: "other", label: "Something else", sizedBy: "description", hint: "e.g. retaining wall, manholes" },
];

export const AREA_SIZES = ["Under 50 m²", "50–200 m²", "200–500 m²", "Over 500 m²", "Not sure"];

export type QuoteResult =
  | { status: "idle" }
  | { status: "sent"; firstName: string; photosUrl: string }
  | { status: "invalid"; message: string }
  | { status: "failed"; whatsappUrl: string };
