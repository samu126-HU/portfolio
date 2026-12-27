export type Side = "visual" | "code" | "neutral";

export function sideOf(href: string): Side {
  const pathname = href.split(/[?#]/)[0].replace(/(.)\/$/, "$1");
  if (pathname === "/visual" || pathname.startsWith("/visual/")) return "visual";
  if (pathname === "/code" || pathname.startsWith("/code/")) return "code";
  return "neutral";
}
