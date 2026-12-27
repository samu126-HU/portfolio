"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dot.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const root = document.documentElement;
    const at = { x: -100, y: -100 };
    const to = { x: -100, y: -100 };
    let frame = 0;
    const follow = () => {
      at.x += (to.x - at.x) * 0.35;
      at.y += (to.y - at.y) * 0.35;
      el.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      frame = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.2 ? requestAnimationFrame(follow) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target as Element;
      root.classList.add("cursor-on");
      to.x = event.clientX;
      to.y = event.clientY;
      // First sighting: appear under the mouse instead of flying in.
      if (!root.dataset.seen) Object.assign(at, to);
      root.dataset.seen = "1";
      frame ||= requestAnimationFrame(follow);
      el.style.opacity = target.closest("dialog, input, textarea, select, iframe") ? "0" : "1";
      el.dataset.over = String(Boolean(target.closest("a, button, label")));
    };
    const leave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      delete root.dataset.seen;
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("cursor-on");
    };
  }, []);

  return <div ref={dot} className="cursor" aria-hidden="true" />;
}
