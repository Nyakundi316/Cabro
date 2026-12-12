import type { Metadata } from "next";

const title = "Concrete Blocks Kenya | Hollow & Solid Walling Blocks";
const description =
  "Browse machine-cut hollow and solid concrete blocks for walling, boundary walls and general construction, with bulk supply support across Kenya.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Nairobi Cabros` },
  description,
  alternates: { canonical: "/products/concrete-blocks" },
  openGraph: { images: [{ url: "/images/products/concrete-blocks/hollow-blocks-stacked.jpeg", alt: "Stacked machine-cut hollow concrete blocks" }], title, description, url: "/products/concrete-blocks" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
