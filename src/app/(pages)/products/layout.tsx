import type { Metadata } from "next";

import { shareImage } from "@/lib/site";
const title = "Cabro Paving Blocks, Kerbs & Culverts in Kenya";
const description =
  "60mm and 80mm cabro paving blocks, kerbs, grass pavers, culverts and fencing posts made in our own factory. Delivered and installed across Kenya. Ask for a free quote on WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Nairobi Cabros` },
  description,
  alternates: { canonical: "/products" },
  openGraph: { images: [shareImage], title, description, url: "/products" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
