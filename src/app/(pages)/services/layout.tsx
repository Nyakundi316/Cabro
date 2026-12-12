import type { Metadata } from "next";

import { shareImage } from "@/lib/site";
const title = "Cabro Paving Services | Supply & Professional Installation";
const description =
  "Professional cabro paving services in Nairobi and Kiambu. From site assessment to installation — we supply and install interlocking cabro blocks for driveways, parking and commercial spaces.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Nairobi Cabros` },
  description,
  alternates: { canonical: "/services" },
  openGraph: { images: [shareImage], title, description, url: "/services" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
