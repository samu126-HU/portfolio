// Server only: reads content/visual/*.json while the site is built.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import images from "@/generated/images.json";
import type { Img, VisualProject } from "./visual-types";

const dir = path.join(process.cwd(), "content/visual");
const manifest = images as Record<string, Omit<Img, "alt">>;
const required = ["title", "type", "category", "cover", "photos", "story"];

function load(file: string): VisualProject {
  const slug = file.replace(/\.json$/, "");
  const raw = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
  const missing = required.filter((key) => !raw[key]);
  if (missing.length) throw new Error(`content/visual/${file} is missing: ${missing.join(", ")}`);
  if (raw.type !== "photography" && raw.type !== "video") throw new Error(`content/visual/${file}: type must be photography or video`);

  const image = (name: string, alt: string): Img => {
    const found = manifest[`${slug}/${name}`];
    if (!found) throw new Error(`content/visual/${file}: media/${slug}/${name} does not exist`);
    return { ...found, alt };
  };
  const photos = raw.photos.map((p: { file: string; alt: string }) => image(p.file, p.alt));
  const cover = image(raw.cover, raw.photos.find((p: { file: string }) => p.file === raw.cover)?.alt ?? raw.title);
  return { gear: [], featured: false, order: 0, date: "", role: "", summary: "", ...raw, slug, cover, photos };
}

export const visualProjects = () =>
  readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map(load)
    .sort((a, b) => a.order - b.order);
