// Server only: looks up the processed versions of a file in media/.
import images from "@/generated/images.json";
import type { Img } from "./image-types";

const manifest = images as Record<string, Omit<Img, "alt">>;

export function image(folder: string, file: string, alt: string): Img {
  const found = manifest[`${folder}/${file}`];
  if (!found) throw new Error(`media/${folder}/${file} does not exist`);
  return { ...found, alt };
}
