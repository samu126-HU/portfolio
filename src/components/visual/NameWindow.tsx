"use client";

import { useMotionValueEvent, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

const BACKGROUND = "#100c0a";
const FONT = '"Bodoni Moda Variable", serif';

type Layout = {
  width: number;
  height: number;
  ratio: number;
  size: number;
  anchor: { x: number; y: number };
  maxScale: number;
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

function write(ctx: CanvasRenderingContext2D, words: string[], { width, height, size }: Layout) {
  ctx.font = `400 ${size}px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  words.forEach((word, i) => ctx.fillText(word, width / 2, height / 2 + (i - (words.length - 1) / 2) * size * 0.95));
}

/**
 * Finds the roomiest spot inside a letter near the middle of the screen. Zooming
 * towards it means the letter itself grows into the window, never a gap.
 */
function findAnchor(words: string[], layout: Layout) {
  const w = Math.round(layout.width);
  const h = Math.round(layout.height);
  const probe = document.createElement("canvas");
  probe.width = w;
  probe.height = h;
  const ctx = probe.getContext("2d", { willReadFrequently: true })!;
  write(ctx, words, layout);
  const alpha = ctx.getImageData(0, 0, w, h).data;

  // Distance from every inked pixel to the nearest bare one (two passes).
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = alpha[i * 4 + 3] > 200 ? 1e6 : 0;
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      d[i] = Math.min(d[i], d[i - 1] + 1, d[i - w] + 1, d[i - w - 1] + 1.414, d[i - w + 1] + 1.414);
    }
  let best = { x: w / 2, y: h / 2, room: 1, score: -Infinity };
  for (let y = h - 2; y > 0; y--)
    for (let x = w - 2; x > 0; x--) {
      const i = y * w + x;
      d[i] = Math.min(d[i], d[i + 1] + 1, d[i + w] + 1, d[i + w + 1] + 1.414, d[i + w - 1] + 1.414);
      const score = d[i] - 0.03 * Math.hypot(x - w / 2, y - h / 2);
      if (d[i] > 1 && score > best.score) best = { x, y, room: d[i], score };
    }
  return best;
}

/** The dark cover with the name cut out of it. Drawn on a canvas so it stays sharp at any zoom. */
export function NameWindow({ words, progress }: { words: string[]; progress: MotionValue<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const layout = useRef<Layout | null>(null);
  const key = words.join(" ");

  const draw = useCallback(
    (value: number) => {
      const el = canvas.current;
      const l = layout.current;
      const ctx = el?.getContext("2d");
      if (!el || !l || !ctx) return;
      const t = clamp(value / 0.88);
      // Exponential growth looks like a steady approach; a linear one seems to rush.
      const scale = Math.pow(l.maxScale, ease(t) * 0.65 + t * t * 0.35);
      const travel = ease(clamp(t * 1.4));
      const x = l.anchor.x + (l.width / 2 - l.anchor.x) * travel;
      const y = l.anchor.y + (l.height / 2 - l.anchor.y) * travel;

      el.style.opacity = String(1 - ease(clamp((t - 0.86) / 0.14)));
      ctx.setTransform(l.ratio, 0, 0, l.ratio, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = BACKGROUND;
      ctx.fillRect(0, 0, l.width, l.height);
      ctx.globalCompositeOperation = "destination-out";
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.translate(-l.anchor.x, -l.anchor.y);
      write(ctx, key.split(" "), l);
      el.style.backgroundColor = "transparent";
    },
    [key],
  );

  useEffect(() => {
    const el = canvas.current!;
    let stopped = false;
    const measure = async () => {
      await document.fonts.load(`400 100px ${FONT}`, key).catch(() => {});
      const { width, height } = el.getBoundingClientRect();
      if (stopped || !width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(width * ratio);
      el.height = Math.round(height * ratio);
      const size = width * (width >= 1024 ? 0.17 : 0.24);
      const next = { width, height, ratio, size, anchor: { x: width / 2, y: height / 2 }, maxScale: 1 };
      const spot = findAnchor(key.split(" "), next);
      next.anchor = { x: spot.x, y: spot.y };
      next.maxScale = (Math.hypot(width, height) / 2 / spot.room) * 1.15;
      layout.current = next;
      draw(progress.get());
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      stopped = true;
      observer.disconnect();
    };
  }, [key, draw, progress]);

  useMotionValueEvent(progress, "change", draw);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden"
      style={{ backgroundColor: BACKGROUND }}
    />
  );
}
