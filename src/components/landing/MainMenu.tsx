"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import site from "@content/site.json";
import menu from "@content/menu.json";
import { Picture } from "@/components/shared/Picture";
import { asset } from "@/lib/asset";
import type { Img } from "@/lib/image-types";
import { TransitionLink } from "@/components/shared/Transitions";

type Id = (typeof menu)[number]["id"];

const grid = "linear-gradient(#22314d 1px, transparent 1px), linear-gradient(90deg, #22314d 1px, transparent 1px)";

type Props = { photo: Img; projects: string[] };

/** Types the listing once; shows it whole when motion is reduced. */
function Terminal({ projects }: { projects: string[] }) {
  const full = ["$ ls projects", ...projects].join("\n");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(full.length);
      return;
    }
    const timer = setInterval(() => setCount((c) => Math.min(c + 1, full.length)), 35);
    return () => clearInterval(timer);
  }, [full]);

  return (
    <pre className="min-h-32 min-w-56 border border-[#22314d] bg-[#121c30] px-4 py-3 font-['Martian_Mono_Variable'] text-[13px] font-light leading-7 text-[#dde7f7]">
      {full.slice(0, count)}
    </pre>
  );
}

export function MainMenu({ photo, projects }: Props) {
  const [active, setActive] = useState<Id>(menu[0].id);
  const [moving, setMoving] = useState(false);
  const code = active === "software";

  // The reel only loads for mouse users who allow motion; others get its still frame.
  useEffect(() => {
    setMoving(window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate flex min-h-[calc(100svh-var(--header))] flex-col overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              style={{
                backgroundColor: code ? "#0b1220" : "#100c0a",
                backgroundImage: code ? grid : undefined,
                backgroundSize: code ? "48px 48px" : undefined,
              }}
            >
              {active === "photography" && <Picture img={photo} sizes="100vw" priority className="h-full w-full object-cover" />}
              {active === "video" &&
                (moving ? (
                  <video className="h-full w-full object-cover" src={asset(`/video/${site.reel.loop}`)} poster={asset(`/video/${site.reel.poster}`)} autoPlay muted loop playsInline />
                ) : (
                  <img className="h-full w-full object-cover" src={asset(`/video/${site.reel.poster}`)} alt="" />
                ))}
              {!code && <div className="absolute inset-0 bg-linear-to-r from-[#100c0a] via-[#100c0a]/85 to-[#100c0a]/40" />}
              {code && (
                <div className="absolute right-12 top-16 hidden md:block">
                  <Terminal projects={projects} />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-12">
          <p className="text-lg text-[#cfc8c0]">{site.tagline}</p>
          <h1 className="mb-6 mt-2 text-xl text-[#cfc8c0]">What are you looking for?</h1>
          <ul className="flex flex-col gap-3">
            {menu.map((m) => {
              const on = m.id === active;
              const soft = m.id === "software";
              const accent = soft ? "#6cb8ff" : "#ff9d4d";
              return (
                <li key={m.id}>
                  <TransitionLink
                    href={m.href}
                    onPointerEnter={() => setActive(m.id)}
                    onFocus={() => setActive(m.id)}
                    style={{ borderColor: on ? accent : "transparent", color: on ? accent : "#f3ede4" }}
                    className="flex min-h-20 flex-col justify-center border-l-4 py-2 pl-4 transition-colors sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-start sm:gap-x-6 sm:pl-5"
                  >
                    <span
                      className={
                        soft
                          ? "font-['Martian_Mono_Variable'] text-[clamp(34px,6vw,62px)] font-medium leading-tight tracking-tight"
                          : "font-['Bodoni_Moda_Variable'] text-[clamp(48px,9vw,88px)] leading-[1.05]"
                      }
                    >
                      {m.label}
                    </span>
                    <span className="text-base text-[#cfc8c0]">{m.description}</span>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </MotionConfig>
  );
}
