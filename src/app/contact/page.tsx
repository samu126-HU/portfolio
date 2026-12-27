import type { Metadata } from "next";
import site from "@content/site.json";
import { pageMeta } from "@/lib/meta";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = pageMeta({ title: "Contact", description: `Book ${site.name} for photography, video or software development.`, path: "/contact/", image: "contact" });

export default function ContactPage() {
  // Placeholders stay as plain text until a real address is filled in.
  const email = site.email.includes("@") ? site.email : "";
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-12">
      <h1 className="font-display text-4xl sm:text-6xl">Contact</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">Tell me what you need and when you need it.</p>
      <div className="mt-12 grid gap-12 md:grid-cols-[3fr_2fr]">
        <ContactForm accessKey={site.formKey} />
        <div className="space-y-8">
          <section>
            <h2 className="text-sm text-muted">Email</h2>
            {email ? (
              <a href={`mailto:${email}`} className="text-xl underline underline-offset-4">
                {email}
              </a>
            ) : (
              <p className="text-xl">{site.email}</p>
            )}
          </section>
          <section>
            <h2 className="text-sm text-muted">Elsewhere</h2>
            <ul>
              {site.socials.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} rel="me noreferrer" target="_blank" className="flex min-h-11 items-center underline underline-offset-4">
                      {s.label}
                    </a>
                  ) : (
                    <span className="flex min-h-11 items-center">{s.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
