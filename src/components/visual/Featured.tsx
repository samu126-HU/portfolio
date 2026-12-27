"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/shared/Transitions";
import type { VisualProject } from "@/lib/visual-types";
import { Picture } from "@/components/shared/Picture";
import { morph } from "@/components/shared/morph";

/** Each featured project stays put while the next one slides over it. */
export function Featured({ projects }: { projects: VisualProject[] }) {
  const section = useRef<HTMLElement>(null);

  // As the next panel slides over, the one underneath eases back and dims.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panels = [...section.current!.children] as HTMLElement[];
    const now = panels.map(() => 0);
    let frame = 0;
    const tick = () => {
      frame = 0;
      const boxes = panels.map((p) => p.getBoundingClientRect());
      panels.forEach((panel, i) => {
        const next = boxes[i + 1];
        const target = next ? Math.min(1, Math.max(0, (boxes[i].bottom - next.top) / boxes[i].height)) : 0;
        now[i] += (target - now[i]) * 0.16;
        if (Math.abs(target - now[i]) < 0.002) now[i] = target;
        else frame ||= requestAnimationFrame(tick);
        panel.style.setProperty("--covered", now[i].toFixed(3));
      });
    };
    const onScroll = () => (frame ||= requestAnimationFrame(tick));
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={section} aria-label="Featured work">
      {projects.map((p) => (
        <div key={p.slug} className="sticky top-(--header) h-[calc(85svh-var(--header))] min-h-96 motion-reduce:static">
          <TransitionLink href={`/visual/${p.slug}`} onClick={morph} className="group relative block h-full overflow-hidden bg-bg">
            <span className="block h-full [scale:calc(1-var(--covered,0)*0.06)]">
              <Picture img={p.cover} sizes="100vw" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
            </span>
            <span className="absolute inset-0 bg-linear-to-t from-[#100c0a] via-[#100c0a]/30 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-12">
              <span className="block font-display text-5xl sm:text-7xl">{p.title}</span>
              <span className="mt-2 block text-ink/80">{p.category}</span>
            </span>
            <span className="pointer-events-none absolute inset-0 bg-black opacity-[calc(var(--covered,0)*0.65)]" />
          </TransitionLink>
        </div>
      ))}
    </section>
  );
}
