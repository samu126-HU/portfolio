"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import site from "@content/site.json";
import menu from "@content/menu.json";
import { TransitionLink } from "@/components/shared/Transitions";

type Id = (typeof menu)[number]["id"];

/** Stand-in backdrops until real media exists (stage 3). */
const backdrops: Record<string, string> = {
  photography: "radial-gradient(90% 90% at 78% 35%, #6b3f22 0%, #2a1910 45%, #100c0a 100%)",
  video: "linear-gradient(200deg, #7a3a1c 0%, #3a1a16 40%, #100c0a 80%)",
  software: "linear-gradient(#22314d 1px, transparent 1px), linear-gradient(90deg, #22314d 1px, transparent 1px)",
};

const lines = ["$ ls projects", ...["[project-one]", "[project-two]", "[project-three]"]];

/** Types the listing once; shows it whole when motion is reduced. */
function Terminal() {
  const full = lines.join("\n");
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

export function MainMenu() {
  const [active, setActive] = useState<Id>(menu[0].id);
  const code = active === "software";

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate flex min-h-[calc(100svh-var(--header))] flex-col overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
              style={{
                backgroundColor: code ? "#0b1220" : "#100c0a",
                backgroundImage: backdrops[active],
                backgroundSize: code ? "48px 48px" : undefined,
              }}
            >
              <div className="absolute right-12 top-16 hidden text-sm text-[#cfc8c0] md:block">
                {code ? <Terminal /> : menu.find((m) => m.id === active)?.preview}
              </div>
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
