"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Img } from "@/lib/visual-types";
import { Picture } from "@/components/shared/Picture";

/** Project header with a gentle parallax. */
export function Hero({ img }: { img: Img }) {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 120]);
  return (
    <div className="h-[70svh] overflow-hidden" style={{ viewTransitionName: "hero" }}>
      <motion.div style={{ y: still ? 0 : y }} className="h-full">
        <Picture img={img} sizes="100vw" priority className="h-full w-full object-cover" />
      </motion.div>
    </div>
  );
}
