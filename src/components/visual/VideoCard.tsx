"use client";

import { useRef, useState } from "react";
import { TransitionLink } from "@/components/shared/Transitions";
import { asset } from "@/lib/asset";
import type { VisualProject } from "@/lib/visual-types";
import { Picture } from "@/components/shared/Picture";
import { morph } from "@/components/shared/morph";

/** Preview plays on hover or focus; touch screens get a Preview button. */
export function VideoCard({ project }: { project: VisualProject }) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  const start = () => {
    setOn(true);
    video.current?.play().catch(() => {});
  };
  const stop = () => {
    setOn(false);
    video.current?.pause();
  };
  const hover = (action: () => void) => (event: React.PointerEvent) => {
    if (event.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) action();
  };

  return (
    <div className="relative" onPointerEnter={hover(start)} onPointerLeave={hover(stop)}>
      <TransitionLink href={`/visual/${project.slug}`} onClick={morph} className="block">
        <span className="relative block aspect-video overflow-hidden">
          <Picture img={project.cover} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover" />
          {project.preview && (
            // preload="none": nothing is downloaded until a preview is asked for.
            <video
              ref={video}
              src={asset(`/video/${project.preview}`)}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
            />
          )}
        </span>
        <span className="mt-3 block font-display text-3xl">{project.title}</span>
        <span className="block text-muted">{project.category}</span>
      </TransitionLink>
      {project.preview && (
        <button
          type="button"
          onClick={on ? stop : start}
          className="absolute right-3 top-3 hidden min-h-11 rounded-full bg-bg/85 px-4 text-sm pointer-coarse:block"
        >
          {on ? "Stop" : "Preview"}
        </button>
      )}
    </div>
  );
}
