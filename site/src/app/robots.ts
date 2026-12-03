import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/registry";

// Everything is public. AI crawlers are welcome: /llms.txt exists for them.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
