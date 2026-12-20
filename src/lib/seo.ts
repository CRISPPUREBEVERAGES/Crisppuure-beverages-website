import { brand } from "@/lib/brand";

export const SITE_URL = "https://crisppurebeverages.in";
export const OG_IMAGE_URL = `${SITE_URL}/assets/crisppure-logo.jpg`;

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildPageHead({
  title,
  description,
  path,
  ogImage = OG_IMAGE_URL,
  ogImageAlt = "CRISPPURE BEVERAGES official logo",
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogImageAlt?: string;
}) {
  const url = canonicalUrl(path);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: brand.company },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "945" },
      { property: "og:image:height", content: "945" },
      { property: "og:image:alt", content: ogImageAlt },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: ogImageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: brand.company,
      alternateName: brand.name,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: OG_IMAGE_URL,
        width: 945,
        height: 945,
      },
      description:
        "CRISPPURE BEVERAGES manufactures and supplies packaged drinking water in 1L, 500ml, 250ml and 200ml bottles.",
      email: brand.email,
      telephone: brand.phone,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: brand.phone,
        email: brand.email,
        contactType: "customer service",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: brand.company,
      alternateName: brand.name,
      url: `${SITE_URL}/`,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};
