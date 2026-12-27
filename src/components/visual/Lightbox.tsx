"use client";

import { useCallback, useEffect, useRef } from "react";
import { TransitionLink } from "@/components/shared/Transitions";
import type { Img } from "@/lib/visual-types";
import { Picture } from "@/components/shared/Picture";

export type Shot = { img: Img; project?: { slug: string; title: string } };
type Props = { shots: Shot[]; index: number | null; onChange: (index: number | null) => void };

/** Full screen viewer: arrow keys, swipe and Esc. The native dialog keeps focus inside. */
export function Lightbox({ shots, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const open = index !== null;

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open) dialog.current?.close();
  }, [open]);

  const step = useCallback(
    (by: number) => index !== null && onChange((index + by + shots.length) % shots.length),
    [index, onChange, shots.length],
  );
  const shot = index === null ? null : shots[index];

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0 text-ink backdrop:bg-black"
    >
      {shot && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-3 py-2 text-sm">
            <p aria-live="polite">
              {index! + 1} of {shots.length}
            </p>
            <button type="button" onClick={() => onChange(null)} className="min-h-11 cursor-pointer px-4">
              Close
            </button>
          </div>
          <div
            className="flex min-h-0 flex-1 touch-pan-y touch-pinch-zoom items-center justify-center px-2"
            onDragStart={(e) => e.preventDefault()}
            onPointerDown={(e) => (startX.current = e.clientX)}
            onPointerUp={(e) => {
              const dx = startX.current === null ? 0 : e.clientX - startX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              startX.current = null;
            }}
          >
            <Picture key={shot.img.base} img={shot.img} sizes="100vw" priority className="max-h-full w-auto max-w-full select-none object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4 px-3 py-2">
            <button type="button" onClick={() => step(-1)} className="min-h-11 cursor-pointer px-4">
              Previous
            </button>
            {shot.project && (
              <TransitionLink href={`/visual/${shot.project.slug}`} onClick={() => onChange(null)} className="text-center text-sm underline underline-offset-4">
                See all of {shot.project.title}
              </TransitionLink>
            )}
            <button type="button" onClick={() => step(1)} className="min-h-11 cursor-pointer px-4">
              Next
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
