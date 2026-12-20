import { createFileRoute } from "@tanstack/react-router";
import {
  AboutSection,
  ContactSection,
  CtaSection,
  DistributorSection,
  Hero,
  HomeEnquirySection,
  ManufacturingSection,
  ProductsSection,
  QualitySection,
  WhoWeServeSection,
  WhyChooseSection,
} from "@/components/site/Sections";

import { buildPageHead } from "@/lib/seo";

const title = "CRISPPURE BEVERAGES | Packaged Drinking Water";
const description =
  "CRISPPURE BEVERAGES manufactures and supplies packaged drinking water in 1L, 500ml, 250ml and 200ml bottles for homes, offices, hospitality, events and retail.";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title,
      description,
      path: "/",
    }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ProductsSection />
      <WhyChooseSection />
      <QualitySection />
      <ManufacturingSection />
      <WhoWeServeSection />
      <DistributorSection />
      <HomeEnquirySection />
      <ContactSection />
      <CtaSection />
    </>
  );
}
