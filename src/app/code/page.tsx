import type { Metadata } from "next";
import site from "@content/site.json";
import { pageMeta } from "@/lib/meta";
import skills from "@content/skills.json";
import { Projects } from "@/components/code/Projects";
import { codeProjects } from "@/lib/code";

export const metadata: Metadata = pageMeta({ title: "Software development", description: `Software development projects by ${site.name}.`, path: "/code/", image: "code" });

export default function CodePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-12">
      <h1 className="font-display text-4xl sm:text-5xl">Projects</h1>
      <p className="mb-10 mt-4 max-w-xl text-lg text-muted">Software by {site.name}. Each project has a short case study.</p>
      <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
        <Projects projects={codeProjects()} />
        <aside aria-labelledby="skills" className="self-start border border-line bg-bg p-5">
          <h2 id="skills" className="font-display text-lg">
            Skills
          </h2>
          {skills.map((group) => (
            <div key={group.area} className="mt-5">
              <h3 className="text-sm text-accent">{group.area}</h3>
              <ul className="mt-2 space-y-1 text-muted">
                {group.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
