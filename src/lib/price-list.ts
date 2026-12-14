// Copied from the Premium Paving Blocks Products Catalogue (CAT V3). Prices are KES per
// square metre for the blocks. Change a price here and the calculator, the price list
// page and the cabro FAQ all pick it up.

export type BlockFamily = "ordinary" | "3d";

export type PavingBlock = {
  id: string;
  // Used where the group heading already says "3D" or "Ordinary"
  short: string;
  name: string;
  family: BlockFamily;
  thicknessMm: 50 | 60 | 80;
  pricePerM2: number;
  image: string;
};

const thumb = (file: string) => `/images/products/cabro/catalogue/${file}.jpg`;

export const PAVING_BLOCKS: PavingBlock[] = [
  { id: "ordinary-50", short: "Ordinary", name: "Ordinary shape cabro", family: "ordinary", thicknessMm: 50, pricePerM2: 850, image: thumb("ordinary-cabro-50mm") },
  { id: "ordinary-60", short: "Ordinary", name: "Ordinary shape cabro", family: "ordinary", thicknessMm: 60, pricePerM2: 950, image: thumb("ordinary-cabro-60mm") },
  { id: "ordinary-80", short: "Ordinary", name: "Ordinary shape cabro", family: "ordinary", thicknessMm: 80, pricePerM2: 1200, image: thumb("ordinary-cabro-80mm") },
  { id: "3d-zigzag", short: "Zigzag coloured", name: "3D zigzag coloured blocks", family: "3d", thicknessMm: 60, pricePerM2: 1300, image: thumb("3d-zigzag-coloured") },
  { id: "3d-arrow", short: "Arrow", name: "3D arrow paving blocks", family: "3d", thicknessMm: 60, pricePerM2: 1500, image: thumb("3d-arrow") },
  { id: "3d-flower", short: "Flower", name: "3D flower paving blocks", family: "3d", thicknessMm: 60, pricePerM2: 1300, image: thumb("3d-flower") },
  { id: "3d-trihex", short: "Trihex", name: "3D trihex blocks", family: "3d", thicknessMm: 60, pricePerM2: 1200, image: thumb("3d-trihex") },
  { id: "3d-heera", short: "Heera", name: "3D heera blocks", family: "3d", thicknessMm: 60, pricePerM2: 1300, image: thumb("3d-heera") },
  { id: "3d-temaco", short: "Temaco", name: "3D temaco blocks", family: "3d", thicknessMm: 60, pricePerM2: 1500, image: thumb("3d-temaco") },
  { id: "3d-hexagonal", short: "Hexagonal", name: "3D hexagonal blocks", family: "3d", thicknessMm: 60, pricePerM2: 1300, image: thumb("3d-hexagonal") },
  { id: "3d-i-shaped", short: "I-shaped", name: "3D I-shaped blocks", family: "3d", thicknessMm: 60, pricePerM2: 1200, image: thumb("3d-i-shaped") },
];

const kesFormat = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });

export const kes = (amount: number) => `KES ${kesFormat.format(amount)}`;

const prices = (family?: BlockFamily) =>
  PAVING_BLOCKS.filter((block) => !family || block.family === family).map((block) => block.pricePerM2);

export const PRICE_RANGE = {
  from: Math.min(...prices()),
  to: Math.max(...prices()),
  threeDFrom: Math.min(...prices("3d")),
  threeDTo: Math.max(...prices("3d")),
};
