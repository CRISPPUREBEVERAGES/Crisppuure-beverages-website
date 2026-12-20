import { createFileRoute } from "@tanstack/react-router";
import { AboutSection, CtaSection, PageHero, WhyChooseSection } from "@/components/site/Sections";

import { buildPageHead } from "@/lib/seo";

const title = "About CRISPPURE BEVERAGES | Packaged Drinking Water";
const description =
  "Learn about CRISPPURE BEVERAGES, a packaged drinking water manufacturer focused on quality, hygienic bottling and reliable supply for retail and business.";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title,
      description,
      path: "/about",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About CRISPPURE"
        title="Refreshing Lives with CRISPPURE"
        subtitle="Quality packaged drinking water for everyday hydration, hospitality, events and business."
      />
      <AboutSection withCta={false} />
      <WhyChooseSection />
      <CtaSection />
    </>
  );
}
