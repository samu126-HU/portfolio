import type { Metadata } from "next";
import site from "@content/site.json";

// The deploy job provides both; the fallback is only for local builds.
const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://samu126-hu.github.io";
export const siteUrl = `${origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`;

type Page = { title: string; description: string; path: string; image: string };

/** Title, description, canonical address and social preview for one page. */
export function pageMeta({ title, description, path, image }: Page): Metadata {
  const url = `${siteUrl}${path}`;
  const images = [{ url: `${siteUrl}/generated/og/${image}.jpg`, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.name}`, description, url, siteName: site.name, type: "website", images },
    twitter: { card: "summary_large_image", images },
  };
}
