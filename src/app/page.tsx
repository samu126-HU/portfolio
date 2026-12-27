import type { Metadata } from "next";
import site from "@content/site.json";
import { MainMenu } from "@/components/landing/MainMenu";
import { codeProjects } from "@/lib/code";
import { pageMeta } from "@/lib/meta";
import { visualProjects } from "@/lib/visual";

const title = `${site.name}: photography, video and software`;
export const metadata: Metadata = {
  ...pageMeta({ title, description: `${site.name} does photography, videography and software development.`, path: "/", image: "home" }),
  title: { absolute: title },
};

export default function Home() {
  const photo = visualProjects().find((p) => p.type === "photography")!.cover;
  return <MainMenu photo={{ ...photo, alt: "" }} projects={codeProjects().map((p) => p.slug)} />;
}
