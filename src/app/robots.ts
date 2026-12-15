import type { MetadataRoute } from "next";

export const dynamic = "force-static";
const SITE = process.env.SITE_URL ?? "http://localhost:3200";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
