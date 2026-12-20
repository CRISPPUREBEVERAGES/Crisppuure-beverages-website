import { createFileRoute } from "@tanstack/react-router";
import {
  CtaSection,
  ManufacturingSection,
  PageHero,
  WhoWeServeSection,
} from "@/components/site/Sections";
import { buildPageHead } from "@/lib/seo";

const title = "Manufacturing | CRISPPURE BEVERAGES Bottling Process";
const description =
  "Discover CRISPPURE BEVERAGES modern manufacturing practices: hygienic production environment, controlled bottling, quality monitoring and secure packaging.";

export const Route = createFileRoute("/manufacturing")({
  head: () =>
    buildPageHead({
      title,
      description,
      path: "/manufacturing",
    }),
  component: ManufacturingPage,
});

function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="Modern Manufacturing. Consistent Quality."
        subtitle="Controlled, monitored production practices behind every CRISPPURE bottle."
      />
      <ManufacturingSection />
      <WhoWeServeSection />
      <CtaSection />
    </>
  );
}
