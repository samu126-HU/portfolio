/** Prefixes files from public/ with the sub-folder the site is served from. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
