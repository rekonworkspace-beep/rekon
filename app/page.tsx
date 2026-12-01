import { Contact } from "@/components/Contact";
import { FaqSection } from "@/components/FaqSection";
import { FindUs } from "@/components/FindUs";
import { Hero } from "@/components/Hero";
import { InstagramStrip } from "@/components/InstagramStrip";
import { JsonLd } from "@/components/JsonLd";
import { PlanFinder } from "@/components/PlanFinder";
import { Plans } from "@/components/Plans";
import { Why } from "@/components/Why";
import { faqFor, faqReviewed } from "@/content/faq";
import { home } from "@/content/pages/home";
import { buildMetadata } from "@/lib/seo";
import { pageGraph } from "@/lib/schema";

export const metadata = buildMetadata("home");

export default function HomePage() {
  const items = faqFor("home");
  return (
    <>
      <JsonLd data={pageGraph("home", { faq: items })} />
      <Hero />
      <PlanFinder />
      <Why />
      <Plans />
      <FaqSection items={items} heading={home.faq.heading} label={home.faq.label} reviewed={faqReviewed} />
      <Contact />
      <FindUs />
      <InstagramStrip />
    </>
  );
}
