import type { Metadata } from "next";

const title = "Concrete Retaining Walls Kenya | Slope & Erosion Solutions";
const description = "Explore concrete retaining solutions for sloped compounds, landscaping and erosion control, with site-specific product guidance from Nairobi Cabros.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Nairobi Cabros` },
  description,
  alternates: { canonical: "/products/retaining-walls" },
  openGraph: { images: [{ url: "/images/share/retaining-walls.jpg", width: 1200, height: 630, alt: "Concrete retaining wall in a landscaped compound" }], title, description, url: "/products/retaining-walls" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
