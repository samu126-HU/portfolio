import type { MetadataRoute } from "next";
import { codeProjects } from "@/lib/code";
import { siteUrl } from "@/lib/meta";
import { visualProjects } from "@/lib/visual";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/visual/",
    "/code/",
    "/about/",
    "/contact/",
    ...visualProjects().map((p) => `/visual/${p.slug}/`),
    ...codeProjects().map((p) => `/code/${p.slug}/`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
