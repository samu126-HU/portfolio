"use client";

import { motion, MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import site from "@content/site.json";
import { sideOf } from "@/lib/side";
import { TransitionLink } from "./Transitions";

const sides = [
  { id: "visual", label: "Visual", href: "/visual" },
  { id: "code", label: "Code", href: "/code" },
] as const;

const pages = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const side = sideOf(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-12">
        <TransitionLink href="/" className="flex min-h-11 items-center text-lg font-semibold">
          {site.name}
        </TransitionLink>
        <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:w-auto sm:gap-x-6 sm:justify-end">
          <MotionConfig reducedMotion="user">
            <nav aria-label="Work" className="flex rounded-full border border-line p-1">
              {sides.map((s) => {
                const on = side === s.id;
                return (
                  <TransitionLink
                    key={s.id}
                    href={s.href}
                    aria-current={on ? "page" : undefined}
                    className="relative flex min-h-11 items-center px-4 text-[15px] sm:px-5"
                  >
                    {on && <motion.span layoutId="side-pill" className="absolute inset-0 rounded-full bg-accent" />}
                    <span className={`relative ${on ? "font-semibold text-bg" : "text-muted"}`}>{s.label}</span>
                  </TransitionLink>
                );
              })}
            </nav>
          </MotionConfig>
          <nav aria-label="Pages" className="flex gap-4 sm:gap-5">
            {pages.map((p) => (
              <TransitionLink
                key={p.href}
                href={p.href}
                aria-current={pathname.startsWith(p.href) ? "page" : undefined}
                className="flex min-h-11 items-center text-[15px] underline-offset-8 hover:underline aria-[current=page]:underline"
              >
                {p.label}
              </TransitionLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
