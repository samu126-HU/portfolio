"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { sideOf } from "@/lib/side";

/** Applies the theme of whichever side you are on. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="shell" data-theme={sideOf(usePathname())}>
      {children}
    </div>
  );
}
