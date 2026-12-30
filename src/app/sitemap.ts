import type { MetadataRoute } from "next";

import { situs } from "@/config/situs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${situs.url}/` }];
}
