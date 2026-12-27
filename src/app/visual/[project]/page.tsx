import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { TransitionLink } from "@/components/shared/Transitions";
import { Hero } from "@/components/visual/Hero";
import { Masonry } from "@/components/visual/Masonry";
import { VideoDialog } from "@/components/visual/VideoDialog";
import { visualProjects } from "@/lib/visual";

type Props = { params: Promise<{ project: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => visualProjects().map((p) => ({ project: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await params;
  const found = visualProjects().find((p) => p.slug === project);
  if (!found) return {};
  return pageMeta({ title: found.title, description: found.summary, path: `/visual/${project}/`, image: `visual-${project}` });
}

export default async function ProjectPage({ params }: Props) {
  const { project } = await params;
  const all = visualProjects();
  const index = all.findIndex((p) => p.slug === project);
  if (index < 0) notFound();
  const p = all[index];
  const next = all[(index + 1) % all.length];
  const facts = [
    ["Date", p.date],
    ["Role", p.role],
    ["Gear", p.gear.join(", ")],
  ].filter(([, value]) => value);

  return (
    <article>
      <Hero key={p.slug} img={p.cover} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-12 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-muted">{p.category}</p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl">{p.title}</h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed">
            {p.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {p.type === "video" && (
            <div className="mt-8">
              <VideoDialog youtubeId={p.youtubeId} title={p.title} label="Play the film" />
            </div>
          )}
        </div>
        <dl className="space-y-4 self-end border-t border-line pt-6">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-sm text-muted">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="px-4 sm:px-12">
        <Masonry key={p.slug} shots={p.photos.map((img) => ({ img }))} />
      </div>
      <nav aria-label="More work" className="px-4 py-16 sm:px-12">
        <TransitionLink href={`/visual/${next.slug}`} className="group block border-t border-line pt-6">
          <span className="block text-muted">Next project</span>
          <span className="font-display text-4xl group-hover:text-accent sm:text-6xl">{next.title}</span>
        </TransitionLink>
      </nav>
    </article>
  );
}
