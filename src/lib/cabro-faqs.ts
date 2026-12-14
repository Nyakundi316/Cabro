// Rendered on /products/cabro and mirrored into FAQPage JSON-LD in that
// route's layout — keep the two in sync by editing only this file.
import { PAVING_BLOCKS, PRICE_RANGE, kes } from "@/lib/price-list";

const ordinaryPrices = PAVING_BLOCKS.filter((block) => block.family === "ordinary").map(
  (block) => `${kes(block.pricePerM2)} (${block.thicknessMm}mm)`,
);
const ordinaryPriceText = `${ordinaryPrices.slice(0, -1).join(", ")} and ${ordinaryPrices.at(-1)}`;

export const CABRO_FAQS = [
  {
    question: "What is the difference between 60mm and 80mm cabro blocks?",
    answer:
      "60mm cabro blocks are the standard choice for residential driveways, compounds, walkways and patios used by cars and light vehicles. 80mm cabro blocks are thicker heavy-duty pavers for parking lots, estate access roads, petrol stations and industrial yards where lorries and frequent traffic pass. The right base preparation matters as much as the block thickness.",
  },
  {
    question: "How much do cabro blocks cost in Kenya?",
    answer: `We price cabro per square metre. Ordinary shape cabro costs ${ordinaryPriceText} per m², and our 60mm 3D paving blocks range from ${kes(PRICE_RANGE.threeDFrom)} to ${kes(PRICE_RANGE.threeDTo)} per m². Those prices cover the blocks. Delivery from our Kiambu yard, site preparation, kerbs and installation are quoted for your site. The price calculator on our cabro pages works out the block cost for your area.`,
  },
  {
    question: "Do you supply cabro blocks only, or also install them?",
    answer:
      "Both. You can order blocks for delivery only, or have our teams handle the full job: site assessment, ground preparation, base compaction, laying, cutting, edge restraints and sand filling.",
  },
  {
    question: "Which areas do you deliver and install in?",
    answer:
      "We are based on Githunguri Road, Kiambu, and regularly supply and install across Nairobi, Kiambu, Ruiru, Thika, Juja, Machakos and nearby areas. Contact us to confirm delivery to your location.",
  },
  {
    question: "What cabro patterns and colours are available?",
    answer:
      "Popular patterns include brick, dumble, trihex, hexagon, wave, zigzag, cobblestone and unipaver, in colours such as grey, red, charcoal, yellow and mixed combinations. Decorative and 3D-effect layouts are available for feature areas.",
  },
  {
    question: "How long does a cabro installation take?",
    answer:
      "It depends on the area size, how much ground preparation is needed and the weather. After a site assessment we confirm the work programme together with your quotation.",
  },
  {
    question: "What is cabro and what is it used for?",
    answer:
      "Cabro is an interlocking concrete paving block, also called a paver. The blocks lock together over a compacted base to form a strong, flexible surface for driveways, compounds, walkways, parking areas, estate roads and industrial yards. Because they interlock rather than set as one slab, individual blocks can be lifted and replaced later.",
  },
  {
    question: "What base preparation do cabro blocks need?",
    answer:
      "Cabro sits on a prepared, well-compacted base — not directly on soft ground. The typical sequence is excavation to the right depth, a compacted sub-base sized for the expected traffic, edge restraints such as kerbs, a levelled bedding layer, then the blocks, finished with joint sand and a final compaction. Correct levels, compaction and drainage matter as much as the block itself.",
  },
  {
    question: "How long do cabro paving blocks last?",
    answer:
      "A correctly installed cabro surface can last many years. Its working life comes down to matching block thickness to the traffic, a properly compacted base, planned drainage and secure edge restraints. Because cabro is an interlocking system, worn or damaged blocks can be lifted and replaced individually instead of resurfacing the whole area.",
  },
  {
    question: "Can damaged or stained cabro blocks be repaired?",
    answer:
      "Yes. A chipped, stained or disturbed block can usually be lifted and swapped for a matching unit, and blocks can also be lifted temporarily to reach a service beneath the paving. Keep a few spare matching blocks after installation. Settlement or low spots need the base diagnosed and rebuilt rather than only replacing the surface blocks.",
  },
] as const;
