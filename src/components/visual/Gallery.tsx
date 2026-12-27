"use client";

import { useEffect, useState } from "react";
import type { VisualProject } from "@/lib/visual-types";
import { Masonry } from "./Masonry";
import { VideoCard } from "./VideoCard";

type Type = "all" | VisualProject["type"];
const types: { id: Type; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "photography", label: "Photography" },
  { id: "video", label: "Video" },
];

function Chip({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-11 cursor-pointer rounded-full border px-5 text-[15px] transition-colors ${on ? "border-accent bg-accent font-semibold text-bg" : "border-line text-muted hover:border-accent hover:text-ink"}`}
    >
      {label}
    </button>
  );
}

export function Gallery({ projects }: { projects: VisualProject[] }) {
  const [type, setType] = useState<Type>("all");
  const [category, setCategory] = useState("all");

  // The main menu links here with ?type=photography or ?type=video.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("type");
    if (wanted === "photography" || wanted === "video") setType(wanted);
  }, []);

  const ofType = projects.filter((p) => type === "all" || p.type === type);
  const categories = [...new Set(ofType.map((p) => p.category))];
  const shown = ofType.filter((p) => category === "all" || p.category === category);
  const videos = shown.filter((p) => p.type === "video");
  const shots = shown
    .filter((p) => p.type === "photography")
    .flatMap((p) => p.photos.map((img) => ({ img, project: { slug: p.slug, title: p.title } })));

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-bg px-4 py-16 sm:px-12">
      <h2 id="gallery-title" className="mb-8 font-display text-4xl sm:text-5xl">
        All work
      </h2>
      <div className="mb-10 flex flex-col gap-3">
        <div role="group" aria-label="Type" className="flex flex-wrap gap-2">
          {types.map((t) => (
            <Chip
              key={t.id}
              label={t.label}
              on={type === t.id}
              onClick={() => {
                setType(t.id);
                setCategory("all");
              }}
            />
          ))}
        </div>
        <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
          <Chip label="All categories" on={category === "all"} onClick={() => setCategory("all")} />
          {categories.map((c) => (
            <Chip key={c} label={c} on={category === c} onClick={() => setCategory(c)} />
          ))}
        </div>
      </div>
      {videos.length > 0 && (
        <ul className="mb-12 grid gap-8 md:grid-cols-2">
          {videos.map((p) => (
            <li key={p.slug} className="reveal">
              <VideoCard project={p} />
            </li>
          ))}
        </ul>
      )}
      {shots.length > 0 && <Masonry shots={shots} />}
      {videos.length + shots.length === 0 && <p className="text-muted">Nothing here yet. Choose another category.</p>}
    </section>
  );
}
