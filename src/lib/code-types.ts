import type { Img } from "./image-types";

export type CodeProject = {
  slug: string;
  name: string;
  summary: string;
  tech: string[];
  order: number;
  screenshots: Img[];
  problem: string;
  role: string;
  approach: string[];
  result: string;
  github: string;
  demo: string;
};
