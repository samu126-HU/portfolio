"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { sideOf } from "@/lib/side";

const Navigate = createContext<(href: string) => void>(() => {});
const trim = (path: string) => path.replace(/(.)\/$/, "$1");

export function Transitions({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const done = useRef<(() => void) | null>(null);

  // The new route has rendered: let the browser run the animation.
  useEffect(() => {
    done.current?.();
    done.current = null;
  }, [pathname]);

  const navigate = useCallback(
    (href: string) => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (trim(href) === trim(pathname) || still || !document.startViewTransition) {
        router.push(href);
        return;
      }
      const from = sideOf(pathname);
      const to = sideOf(href);
      const root = document.documentElement;
      if (to !== "neutral" && to !== from) root.dataset.wipe = to;
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            done.current = resolve;
            // Never hold the page if a route is slow to load.
            setTimeout(resolve, 800);
            router.push(href);
          }),
      );
      transition.finished.finally(() => delete root.dataset.wipe);
    },
    [pathname, router],
  );

  return (
    <Navigate.Provider value={navigate}>
      {children}
      <div className="seam" aria-hidden="true" />
    </Navigate.Provider>
  );
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** A normal link that animates the page change. Modified clicks behave as usual. */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  const navigate = useContext(Navigate);
  return (
    <Link
      href={href}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(href);
      }}
    />
  );
}
