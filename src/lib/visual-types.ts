import type { Img } from "./image-types";

export type { Img };

export type VisualProject = {
  slug: string;
  title: string;
  type: "photography" | "video";
  category: string;
  date: string;
  role: string;
  gear: string[];
  summary: string;
  story: string[];
  featured: boolean;
  order: number;
  cover: Img;
  photos: Img[];
  preview?: string;
  youtubeId?: string;
};
