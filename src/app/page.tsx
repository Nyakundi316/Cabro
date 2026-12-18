import { CabroGuide } from "@/components/cabro-guide";
import { CoreProducts } from "@/components/core-products";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { PartnerMarquee } from "@/components/partner-marquee";
import { RequestQuote } from "@/components/request-quote";
import { WhoWeAre } from "@/components/who-we-are";
import { WhyChoose } from "@/components/why-choose";

// Hero is this site's own; everything after it follows premiumcabro.com's homepage order
export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <PartnerMarquee />
      <WhyChoose />
      <CoreProducts />
      <CabroGuide />
      <HowItWorks />
      <WhoWeAre />
      <RequestQuote />
    </main>
  );
}
