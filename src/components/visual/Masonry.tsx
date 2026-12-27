"use client";

import { useState } from "react";
import { Lightbox, type Shot } from "./Lightbox";
import { Picture } from "@/components/shared/Picture";

/** Columns keep every photo at its own aspect ratio. */
export function Masonry({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {shots.map((shot, i) => (
          <li key={shot.img.base} className="reveal mb-3 break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="group block w-full cursor-zoom-in overflow-hidden" aria-label={`Open ${shot.img.alt}`}>
              <Picture
                img={shot.img}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox shots={shots} index={open} onChange={setOpen} />
    </>
  );
}
