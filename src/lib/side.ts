export type Side = "visual" | "code" | "neutral";

export function sideOf(pathname: string): Side {
  if (pathname === "/visual" || pathname.startsWith("/visual/")) return "visual";
  if (pathname === "/code" || pathname.startsWith("/code/")) return "code";
  return "neutral";
}
