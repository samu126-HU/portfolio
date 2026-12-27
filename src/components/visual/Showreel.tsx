"use client";

import { useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { NameWindow } from "./NameWindow";
import { VideoDialog } from "./VideoDialog";

type Props = { name: string; loop: string; poster: string; youtubeId?: string };

/** The name is a window onto the reel; scrolling opens it. Native scrolling, never taken over. */
export function Showreel({ name, loop, poster, youtubeId }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  // Wheel clicks arrive in steps; the spring turns them into one continuous glide.
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.6, restDelta: 0.0001 });

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.play().catch(() => {});
  }, []);

  return (
    <section ref={section} aria-label="Showreel" className="h-[250svh] motion-reduce:h-auto">
      <div className="sticky top-(--header) h-[calc(100svh-var(--header))] overflow-hidden motion-reduce:static">
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          src={asset(`/video/${loop}`)}
          poster={asset(`/video/${poster}`)}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-hidden="true"
          tabIndex={-1}
        />
        <NameWindow words={name.split(" ")} progress={smooth} />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-linear-to-t from-black/80 to-transparent px-4 pb-6 pt-16 sm:px-12">
          <h1 className="text-base text-ink">Photography and video by {name}</h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => (playing ? video.current?.pause() : video.current?.play())}
              className="min-h-12 cursor-pointer rounded-full border border-ink/50 px-5"
            >
              {playing ? "Pause" : "Play loop"}
            </button>
            <VideoDialog youtubeId={youtubeId} title={`${name} showreel`} label="Play with sound" />
          </div>
        </div>
      </div>
    </section>
  );
}
