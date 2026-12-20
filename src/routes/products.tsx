import { createFileRoute } from "@tanstack/react-router";
import {
  CtaSection,
  DistributorSection,
  PageHero,
  ProductsSection,
} from "@/components/site/Sections";
import { extendedProducts, products } from "@/lib/brand";
import { buildPageHead } from "@/lib/seo";

const title = "Products | CRISPPURE BEVERAGES Water Bottles & Jars";
const description =
  "Explore CRISPPURE packaged drinking water in 1L, 500ml, 250ml and 200ml bottles, plus 2L, 5L and 20L jar formats for homes, offices, events and hospitality.";

export const Route = createFileRoute("/products")({
  head: () =>
    buildPageHead({
      title,
      description,
      path: "/products",
    }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Range"
        title="Our Products"
        subtitle="Refreshing hydration for every occasion."
      />
      {/* 4 Main Standard Sizes */}
      <ProductsSection showHeading={false} productList={products} />
      {/* Bulk & Dispenser Packaging */}
      <ProductsSection
        eyebrow="Commercial & Bulk Range"
        title="Larger Formats & Dispensers"
        subtitle="Designed for families, gatherings, workplaces and dispensers."
        showHeading={true}
        productList={extendedProducts}
      />
      <DistributorSection />
      <CtaSection />
    </>
  );
}
