import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const live = process.env.SITE_LIVE === "true";
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://alexbarraganhomes.com";
  return {
    rules: live
      ? [{ userAgent: "*", allow: "/", disallow: ["/admin", "/preview/", "/api/"] }]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${site}/sitemap.xml`,
  };
}
