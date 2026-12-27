"use client";

import { useRef, useState } from "react";

type Props = { youtubeId?: string; title: string; label: string };

/** YouTube is only contacted after the visitor asks to play. */
export function VideoDialog({ youtubeId, title, label }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
        className="min-h-12 cursor-pointer rounded-full bg-accent px-7 font-semibold text-bg transition-transform hover:scale-105"
      >
        {label}
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={title}
        className="m-auto w-[min(94vw,1200px)] bg-bg p-0 text-ink backdrop:bg-black/90"
      >
        <div className="flex justify-end p-2">
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 cursor-pointer px-4">
            Close
          </button>
        </div>
        <div className="grid aspect-video place-items-center bg-black">
          {open &&
            (youtubeId ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <p className="px-6 text-center text-muted">[YOUTUBE VIDEO ID] Add one to play the full film here.</p>
            ))}
        </div>
      </dialog>
    </>
  );
}
