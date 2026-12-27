import type { Metadata } from "next";
import { TransitionLink } from "@/components/shared/Transitions";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-12">
      <h1 className="font-display text-4xl sm:text-6xl">Page not found</h1>
      <p className="mt-6 text-lg text-muted">The address may have changed. Pick where to go next.</p>
      <div className="mt-8 flex flex-wrap gap-6">
        {[["/", "Main menu"], ["/visual", "Visual work"], ["/code", "Code"], ["/contact", "Contact"]].map(([href, label]) => (
          <TransitionLink key={href} href={href} className="flex min-h-11 items-center underline underline-offset-4">
            {label}
          </TransitionLink>
        ))}
      </div>
    </div>
  );
}
