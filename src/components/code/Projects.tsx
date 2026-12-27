"use client";

import { useState } from "react";
import { morph } from "@/components/shared/morph";
import { Picture } from "@/components/shared/Picture";
import { TransitionLink } from "@/components/shared/Transitions";
import type { CodeProject } from "@/lib/code-types";
import { Tags } from "./Tags";

export function Projects({ projects }: { projects: CodeProject[] }) {
  const [tech, setTech] = useState<string | null>(null);
  const all = [...new Set(projects.flatMap((p) => p.tech))];
  const shown = tech ? projects.filter((p) => p.tech.includes(tech)) : projects;

  return (
    <section aria-label="Projects">
      <div role="group" aria-label="Filter by technology" className="mb-6 flex flex-wrap gap-2">
        {[null, ...all].map((t) => (
          <button
            key={t ?? "all"}
            type="button"
            aria-pressed={tech === t}
            onClick={() => setTech(t)}
            className={`min-h-11 cursor-pointer border px-4 text-sm transition-colors ${tech === t ? "border-accent bg-accent font-semibold text-bg" : "border-line bg-bg text-muted hover:border-accent hover:text-ink"}`}
          >
            {t ?? "All"}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      <ul className="grid gap-4">
        {shown.map((p) => (
          <li key={p.slug} className="reveal">
            <TransitionLink
              href={`/code/${p.slug}`}
              onClick={morph}
              className="group grid border border-line bg-[#121c30] transition-colors hover:border-accent md:grid-cols-[2fr_3fr]"
            >
              <span className="block aspect-video overflow-hidden border-line max-md:border-b md:border-r">
                <Picture img={p.screenshots[0]} sizes="(min-width: 768px) 30vw, 100vw" className="h-full w-full object-cover" />
              </span>
              <span className="flex flex-col justify-center gap-3 p-5">
                <span className="font-display text-xl group-hover:text-accent">{p.name}</span>
                <span className="text-muted">{p.summary}</span>
                <Tags tech={p.tech} />
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
