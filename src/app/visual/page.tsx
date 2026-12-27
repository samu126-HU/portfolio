import type { Metadata } from "next";
import site from "@content/site.json";
import { pageMeta } from "@/lib/meta";
import { Featured } from "@/components/visual/Featured";
import { Gallery } from "@/components/visual/Gallery";
import { Showreel } from "@/components/visual/Showreel";
import { visualProjects } from "@/lib/visual";

export const metadata: Metadata = pageMeta({ title: "Photography and video", description: `Photography and video by ${site.name}.`, path: "/visual/", image: "visual" });

export default function VisualPage() {
  const projects = visualProjects();
  return (
    <>
      <Showreel name={site.name} {...site.reel} />
      <Featured projects={projects.filter((p) => p.featured)} />
      <Gallery projects={projects} />
    </>
  );
}
