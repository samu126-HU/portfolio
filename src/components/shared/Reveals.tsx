"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Eases elements marked "reveal" into place the first time they come into view. */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const show = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reveal = "in";
          show.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    const collect = () =>
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Anything already on screen is left alone, so nothing blinks or waits.
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.dataset.reveal = "wait";
        show.observe(el);
      });
    collect();
    // Filters add new items later.
    const added = new MutationObserver(collect);
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      show.disconnect();
      added.disconnect();
    };
  }, [pathname]);

  return null;
}
