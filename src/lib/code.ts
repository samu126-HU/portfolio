// Server only: reads content/code/*.json while the site is built.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { CodeProject } from "./code-types";
import { image } from "./images";

const dir = path.join(process.cwd(), "content/code");
const required = ["name", "summary", "tech", "screenshots", "problem", "role", "approach", "result"];

function load(file: string): CodeProject {
  const slug = file.replace(/\.json$/, "");
  const raw = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
  const missing = required.filter((key) => !raw[key]?.length);
  if (missing.length) throw new Error(`content/code/${file} is missing: ${missing.join(", ")}`);
  const screenshots = raw.screenshots.map((s: { file: string; alt: string }) => image(`code-${slug}`, s.file, s.alt));
  return { order: 0, github: "", demo: "", ...raw, slug, screenshots };
}

export const codeProjects = () =>
  readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map(load)
    .sort((a, b) => a.order - b.order);
