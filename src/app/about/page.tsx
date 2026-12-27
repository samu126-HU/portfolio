import type { Metadata } from "next";
import site from "@content/site.json";
import { pageMeta } from "@/lib/meta";
import { TransitionLink } from "@/components/shared/Transitions";
import { asset } from "@/lib/asset";

export const metadata: Metadata = pageMeta({ title: "About", description: `About ${site.name}: photography, video and software development.`, path: "/about/", image: "about" });

const sides = [
  { theme: "visual", title: "Visual", text: site.about.visual, href: "/visual", link: "See the visual work" },
  { theme: "code", title: "Code", text: site.about.code, href: "/code", link: "See the code" },
];

export default function AboutPage() {
  const { portrait, cv, both } = site.about;
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-12">
      <div className="grid items-end gap-8 md:grid-cols-[1fr_18rem]">
        <div>
          <h1 className="font-display text-4xl sm:text-6xl">{site.name}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{site.bio}</p>
        </div>
        {portrait ? (
          <img src={asset(portrait)} alt={`Portrait of ${site.name}`} className="aspect-[4/5] w-full object-cover" />
        ) : (
          <div className="grid aspect-[4/5] w-full place-items-center border border-dashed border-line text-muted">[PORTRAIT]</div>
        )}
      </div>

      {/* The two sides meet at the seam. */}
      <div className="mt-16 grid gap-0.5 bg-ink md:grid-cols-2">
        {sides.map((s) => (
          <section key={s.theme} data-theme={s.theme} className="flex flex-col items-start gap-4 bg-bg p-8 text-ink">
            <h2 className="font-display text-3xl">{s.title}</h2>
            <p className="leading-relaxed text-muted">{s.text}</p>
            <TransitionLink href={s.href} className="mt-auto flex min-h-11 items-center text-accent underline underline-offset-4">
              {s.link}
            </TransitionLink>
          </section>
        ))}
      </div>

      <section aria-labelledby="both" className="reveal mt-16 max-w-2xl">
        <h2 id="both" className="text-2xl font-semibold">
          Where they meet
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{both}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <TransitionLink href="/contact" className="flex min-h-12 items-center rounded-full bg-ink px-7 font-semibold text-bg">
            Contact me
          </TransitionLink>
          {cv ? (
            <a href={asset(cv)} download className="flex min-h-12 items-center rounded-full border border-ink/50 px-7">
              Download CV
            </a>
          ) : (
            <span className="flex min-h-12 items-center rounded-full border border-dashed border-line px-7 text-muted">[CV FILE]</span>
          )}
        </div>
      </section>
    </div>
  );
}
