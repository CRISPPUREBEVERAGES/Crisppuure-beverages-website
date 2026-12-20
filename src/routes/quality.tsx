import { createFileRoute } from "@tanstack/react-router";
import { CtaSection, PageHero, QualitySection, WhyChooseSection } from "@/components/site/Sections";

import { buildPageHead } from "@/lib/seo";

const title = "Quality Process | CRISPPURE BEVERAGES Drinking Water";
const description =
  "See how CRISPPURE BEVERAGES maintains quality at every step: water source, purification, quality checks, bottle filling, sealing, packaging and distribution.";

export const Route = createFileRoute("/quality")({
  head: () =>
    buildPageHead({
      title,
      description,
      path: "/quality",
    }),
  component: QualityPage,
});

function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality"
        title="Quality at Every Step"
        subtitle="Careful, consistent handling from water source to distribution."
      />
      <QualitySection />
      <WhyChooseSection />
      <CtaSection />
    </>
  );
}
