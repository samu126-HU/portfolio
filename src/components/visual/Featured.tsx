"use client";

import { TransitionLink } from "@/components/shared/Transitions";
import type { VisualProject } from "@/lib/visual-types";
import { Picture } from "@/components/shared/Picture";
import { morph } from "@/components/shared/morph";

/** Each featured project stays put while the next one slides over it. */
export function Featured({ projects }: { projects: VisualProject[] }) {
  return (
    <section aria-label="Featured work">
      {projects.map((p) => (
        <div key={p.slug} className="sticky top-(--header) h-[calc(85svh-var(--header))] min-h-96 motion-reduce:static">
          <TransitionLink href={`/visual/${p.slug}`} onClick={morph} className="group relative block h-full overflow-hidden bg-bg">
            <Picture img={p.cover} sizes="100vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute inset-0 bg-linear-to-t from-[#100c0a] via-[#100c0a]/30 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-12">
              <span className="block font-display text-5xl sm:text-7xl">{p.title}</span>
              <span className="mt-2 block text-ink/80">{p.category}</span>
            </span>
          </TransitionLink>
        </div>
      ))}
    </section>
  );
}
