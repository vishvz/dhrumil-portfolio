import { Email } from "@/components/Email";
import { Terminal } from "@/components/Terminal";
import { LINKEDIN, RESUME_PDF, certs, education, experience, person, projects, skills } from "@/content/resume";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="grid scroll-mt-20 gap-8 border-t border-line py-20 md:grid-cols-[14rem_1fr] md:gap-12 md:py-28">
      <h2 id={`${id}-h`} className="text-2xl font-semibold tracking-tight md:sticky md:top-24 md:self-start">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line/60 bg-ink/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <a href="#top" className="font-semibold tracking-tight">Dhrumil Solanki</a>
          <ul className="hidden gap-7 text-sm text-dim md:flex">
            {[["work", "Work"], ["projects", "Projects"], ["skills", "Skills"], ["contact", "Contact"]].map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="transition-colors hover:text-bone">{label}</a></li>
            ))}
          </ul>
          <Terminal />
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section id="top" className="flex min-h-[calc(100dvh-4rem)] flex-col justify-center py-20">
          <p className="text-dim">
            {person.name}. {person.role} at KPMG India, Mumbai.
          </p>
          <h1 className="mt-6 max-w-[16ch] text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.035em] [font-variation-settings:'opsz'_96]">
            <span className="redact redact-1">I think like an attacker</span>{" "}
            <span className="redact redact-2">and build like</span>{" "}
            <span className="redact redact-3">an engineer.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-dim">{person.summary}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={RESUME_PDF} {...ext} className="btn btn-primary">Download resume (PDF)</a>
            <Email className="btn" label="Email me" />
            <a href={LINKEDIN} {...ext} className="btn">LinkedIn</a>
          </div>
          <p className="mt-16 font-mono text-sm text-dim">
            <span className="text-amber">$</span> currently testing web apps and APIs for broken access control
            <span className="caret ml-1" aria-hidden="true" />
          </p>
        </section>

        <Section id="approach" title="How I work">
          <ul className="max-w-2xl space-y-6 text-lg leading-relaxed">
            {person.approach.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </Section>

        <Section id="work" title="Experience">
          <ol className="relative max-w-3xl border-l border-line">
            {experience.map((j) => (
              <li key={j.title + j.start} className="relative pb-12 pl-8 last:pb-0">
                <span aria-hidden="true" className={`absolute -left-[5px] top-2 size-[9px] ${j.end === "Present" ? "bg-amber" : "border border-dim bg-ink"}`} />
                <p className="text-sm tabular-nums text-dim">
                  <time>{j.start}</time> to <time>{j.end}</time>, {j.place}
                </p>
                <h3 className="mt-1 text-xl font-semibold">
                  {j.title}, <span className="text-dim">{j.org}</span>
                </h3>
                <ul className="mt-3 space-y-1.5 text-dim">
                  {j.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects and exercises">
          <ul className="divide-y divide-line border-y border-line">
            {projects.map((p) => (
              <li key={p.name} className="grid gap-3 py-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
                <div>
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="text-sm text-dim">{p.kind}, {p.when}</p>
                </div>
                <div>
                  <p className="max-w-prose leading-relaxed">{p.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
                    {p.tags.map((t) => <li key={t} className="border border-line px-2 py-0.5 text-sm text-dim">{t}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-semibold">{s.group}</dt>
                <dd className="mt-2 text-dim">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="certs" title="Certifications">
          <ul className="grid gap-4 sm:grid-cols-3">
            {certs.map((c) => (
              <li key={c.short} className="border border-line bg-panel/60 p-6">
                <p className="text-4xl font-bold tracking-tight text-amber">{c.short}</p>
                <p className="mt-3 font-medium">{c.name}</p>
                <p className="text-sm text-dim">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education">
          <ul className="space-y-6">
            {education.map((e) => (
              <li key={e.school} className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-lg font-semibold">{e.degree}</h3>
                  <p className="text-dim">{e.school}, {e.place}</p>
                </div>
                <p className="tabular-nums text-dim">{e.when}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-xl text-lg text-dim">
            Hiring for AppSec, pentesting or red team work, or want a second pair of eyes on an app? Email is fastest.
          </p>
          <p className="mt-8 text-[clamp(1.25rem,3.5vw,2.25rem)] font-semibold tracking-tight">
            <Email className="link break-all" />
          </p>
          <p className="mt-6">
            <a href={LINKEDIN} {...ext} className="link">LinkedIn</a>
            <span className="mx-3 text-line" aria-hidden="true">/</span>
            <a href="/.well-known/security.txt" className="link">security.txt</a>
          </p>
        </Section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 border-t border-line px-6 py-10 text-sm text-dim">
        <p>&copy; {new Date().getFullYear()} {person.name}</p>
        <p>
          Found a bug in this site? <Email className="link" label="Report it" />. Press <kbd className="border border-line px-1.5 font-mono text-xs">`</kbd> for a shell.
        </p>
      </footer>
    </>
  );
}
