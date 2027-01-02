import path from "node:path";

import type { NextConfig } from "next";

import { RETIRED_BLOG_SLUGS } from "./src/data/retired-blog-posts";

/** Service pages from the old WordPress site, now part of How we work. */
const WORDPRESS_SERVICE_PAGES = [
  "website-development",
  "digital-marketing-services",
  "book-keeping-services",
  "virtual-assistance-services",
  "ai-automation-development",
];

const nextConfig: NextConfig = {
  // A stray lockfile in the home directory otherwise makes Turbopack pick the
  // wrong workspace root.
  turbopack: { root: path.resolve(__dirname) },
  async redirects() {
    // The site was rebuilt around Forward Deployed Engineering. Every retired
    // URL 301s to the closest page so links and rankings carry over.
    const WHAT_WE_BUILD = "/how-we-work#what-we-build";
    const ENGAGEMENT_MODEL = "/how-we-work#engagement-model";

    return [
      // Service pages, then the single What we build page, became a section of How we work.
      { source: "/services/ai-audit", destination: ENGAGEMENT_MODEL, statusCode: 301 },
      { source: "/what-we-build/ai-audit", destination: ENGAGEMENT_MODEL, statusCode: 301 },
      { source: "/services", destination: WHAT_WE_BUILD, statusCode: 301 },
      { source: "/services/:slug*", destination: WHAT_WE_BUILD, statusCode: 301 },
      { source: "/what-we-build", destination: WHAT_WE_BUILD, statusCode: 301 },
      { source: "/what-we-build/:slug*", destination: WHAT_WE_BUILD, statusCode: 301 },
      // The coaching product case study gave way to the same client's engineering agents.
      { source: "/case-studies/ai-coaching-platform-mvp", destination: "/case-studies/ai-engineering-agents-in-slack", statusCode: 301 },
      // Pricing became the engagement model.
      { source: "/pricing", destination: ENGAGEMENT_MODEL, statusCode: 301 },
      // CAT is an R&D product, mentioned on About; its marketing page is retired.
      { source: "/products/:path*", destination: "/about", statusCode: 301 },
      // E-commerce lead magnet and event listings that predate the repositioning.
      { source: "/resources/:path*", destination: "/", statusCode: 301 },
      { source: "/events", destination: "/about", statusCode: 301 },
      ...RETIRED_BLOG_SLUGS.map((slug) => ({
        source: `/blog/${slug}`,
        destination: "/blog",
        statusCode: 301 as const,
      })),
      // The WordPress site that ran here until August 2026. Google still shows
      // some of these URLs, so each goes to the closest page instead of a 404.
      // Old posts sat at the root rather than under /blog.
      ...RETIRED_BLOG_SLUGS.map((slug) => ({
        source: `/${slug}`,
        destination: "/blog",
        statusCode: 301 as const,
      })),
      ...WORDPRESS_SERVICE_PAGES.map((slug) => ({
        source: `/${slug}`,
        destination: WHAT_WE_BUILD,
        statusCode: 301 as const,
      })),
      { source: "/contact-us", destination: "/contact", statusCode: 301 },
      { source: "/privacy-policy-2", destination: "/privacy", statusCode: 301 },
      { source: "/privacy-policy", destination: "/privacy", statusCode: 301 },
      // There is no terms page; privacy is the only legal page on the site.
      { source: "/terms-of-services", destination: "/privacy", statusCode: 301 },
      { source: "/section", destination: "/", statusCode: 301 },
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/tag/:path*", destination: "/blog", statusCode: 301 },
      { source: "/category/:path*", destination: "/blog", statusCode: 301 },
      { source: "/feed", destination: "/blog", statusCode: 301 },
      // The site lives on theagilemorph.com; agilemorph.in, .dev and .biz are
      // older domains on the same deploy. /api is left out so webhooks still
      // pointed at an old host (Sanity revalidation) keep working: a 301 would
      // turn their POST into a GET.
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "^(www\\.)?agilemorph\\.(in|dev|biz)$" }],
        destination: "https://theagilemorph.com/:path",
        statusCode: 301,
      },
    ];
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@portabletext/react",
      "@sanity/image-url",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
  },
};

export default nextConfig;
