import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { SectionNav } from "@/components/code/SectionNav";
import { Tags } from "@/components/code/Tags";
import { Picture } from "@/components/shared/Picture";
import { TransitionLink } from "@/components/shared/Transitions";
import { codeProjects } from "@/lib/code";

type Props = { params: Promise<{ project: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => codeProjects().map((p) => ({ project: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await params;
  const found = codeProjects().find((p) => p.slug === project);
  if (!found) return {};
  return pageMeta({ title: found.name, description: found.summary, path: `/code/${project}/`, image: `code-${project}` });
}

const sections = [
  { id: "problem", label: "Problem" },
  { id: "role", label: "My role" },
  { id: "approach", label: "Approach" },
  { id: "result", label: "Result" },
];

function LinkButton({ href, label }: { href: string; label: string }) {
  // Without an address, say so instead of showing a link that goes nowhere.
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center bg-accent px-5 font-semibold text-bg">
      {label}
    </a>
  ) : (
    <span className="flex min-h-11 items-center border border-dashed border-line bg-bg px-5 text-muted">[{label.toUpperCase()} LINK]</span>
  );
}

export default async function CaseStudy({ params }: Props) {
  const { project } = await params;
  const all = codeProjects();
  const index = all.findIndex((p) => p.slug === project);
  if (index < 0) notFound();
  const p = all[index];
  const next = all[(index + 1) % all.length];
  const [hero, ...rest] = p.screenshots;
  const text: Record<string, string[]> = { problem: [p.problem], role: [p.role], approach: p.approach, result: [p.result] };

  return (
    <article className="mx-auto max-w-6xl px-4 py-16 sm:px-12">
      <h1 className="font-display text-3xl sm:text-5xl">{p.name}</h1>
      <p className="mb-5 mt-4 max-w-2xl text-lg text-muted">{p.summary}</p>
      <Tags tech={p.tech} />
      <div className="mt-6 flex flex-wrap gap-3">
        <LinkButton href={p.github} label="GitHub" />
        <LinkButton href={p.demo} label="Live demo" />
      </div>
      <div className="mt-10 border border-line" style={{ viewTransitionName: "hero" }}>
        <Picture key={hero.base} img={hero} sizes="(min-width: 1152px) 1056px, 100vw" priority className="h-auto w-full" />
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-[12rem_1fr]">
        <SectionNav sections={sections} />
        <div className="max-w-2xl space-y-16">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="reveal scroll-mt-44">
              <h2 id={`${s.id}-title`} className="mb-4 font-display text-2xl">
                {s.label}
              </h2>
              <div className="space-y-4 text-lg leading-relaxed">
                {text[s.id].map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {s.id === "approach" &&
                rest.map((shot) => (
                  <div key={shot.base} className="mt-8 border border-line">
                    <Picture img={shot} sizes="(min-width: 768px) 672px, 100vw" className="h-auto w-full" />
                  </div>
                ))}
            </section>
          ))}
        </div>
      </div>
      <nav aria-label="More projects" className="mt-24 border-t border-line pt-6">
        <TransitionLink href={`/code/${next.slug}`} className="group block">
          <span className="block text-muted">Next project</span>
          <span className="font-display text-2xl group-hover:text-accent">{next.name}</span>
        </TransitionLink>
      </nav>
    </article>
  );
}
