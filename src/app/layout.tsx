import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/martian-mono";
import "@fontsource-variable/schibsted-grotesk";
import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import site from "@content/site.json";
import { Cursor } from "@/components/shared/Cursor";
import { Reveals } from "@/components/shared/Reveals";
import { Header } from "@/components/shared/Header";
import { Shell } from "@/components/shared/Shell";
import { Transitions } from "@/components/shared/Transitions";

export const metadata: Metadata = {
  title: { default: `${site.name}: photography, video and software`, template: `%s | ${site.name}` },
  description: `${site.name} does photography, videography and software development.`,
};

export const viewport: Viewport = { themeColor: "#100c0a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Transitions>
          <Shell>
            <a href="#main" className="sr-only z-50 bg-ink px-4 py-3 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
              Skip to content
            </a>
            <Header />
            <main id="main">{children}</main>
          </Shell>
        </Transitions>
        <Cursor />
        <Reveals />
      </body>
    </html>
  );
}
