import type { NextConfig } from "next";

// On GitHub Pages a project site lives under /<repo>, set by the deploy job.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
