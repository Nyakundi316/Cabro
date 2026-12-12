import type { Metadata } from "next";

const title = "Concrete Culverts Kenya | Reinforced Drainage Culverts";
const description =
  "Heavy-duty reinforced concrete culverts for road drainage, stormwater management and estate access. Available in 300mm to 1200mm sizes. Supply and delivery across Kenya.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Nairobi Cabros` },
  description,
  alternates: { canonical: "/products/culverts" },
  openGraph: { images: [{ url: "/images/share/culverts.jpg", width: 1200, height: 630, alt: "Reinforced concrete culverts" }], title, description, url: "/products/culverts" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
