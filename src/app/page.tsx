import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";

const ROTATING = ["AI and LLM pipelines.", "distributed rate limiters.", "full-stack web apps."];

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-2 flex items-center gap-3.5">
      <h2 className="m-0 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand">
        {index} · {title}
      </h2>
      <span className="rule" aria-hidden="true" />
    </div>
  );
}

function splitTitle(title: string) {
  const [name, ...rest] = title.split(" — ");
  return { name, subtitle: rest.join(" — ") };
}

export default function Page() {
  const firstName = DATA.name.split(" ")[0];
  const city = DATA.location.split(",")[0];
  const socials = Object.values(DATA.contact.social).filter((s) => s.navbar);

  return (
    <main className="flex min-h-[100dvh] flex-col">
      {/* Hero */}
      <section id="hero" className="flex flex-col gap-[22px]">
        <p
          className="in m-0 inline-flex items-center gap-2.5 text-sm text-muted-foreground"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="dot" aria-hidden="true" />
          Software Engineer · {city}, India
        </p>
        <h1 className="m-0 font-serif text-[clamp(48px,10vw,80px)] font-medium leading-[1.02] tracking-[-0.02em]">
          <span className="mask">
            <span className="lift" style={{ animationDelay: "0.2s" }}>
              {DATA.name}
            </span>
          </span>
        </h1>
        <p
          className="in m-0 text-[19px] leading-[1.7] text-foreground/80"
          style={{ animationDelay: "0.45s" }}
        >
          <span className="sr-only">
            Hi, I&apos;m {firstName}. I build {ROTATING.join(" ")}
          </span>
          <span aria-hidden="true">
            Hi, I&apos;m {firstName}. I build{" "}
            <span className="words whitespace-nowrap font-medium text-brand">
              <span>
                {[...ROTATING, ROTATING[0]].map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </span>
            </span>
          </span>
          <br />
          {DATA.description}
        </p>
        <p
          className="in m-0 flex flex-wrap gap-x-[22px] gap-y-2 text-[15px] text-muted-foreground"
          style={{ animationDelay: "0.65s" }}
        >
          {socials.map((s) => (
            <Link
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ul hover:text-foreground"
            >
              {s.name}
            </Link>
          ))}
          <a href="/AbhishekResume.pdf" download className="ul hover:text-foreground">
            Résumé
          </a>
        </p>
      </section>

      {/* About */}
      <section id="about" className="rv mt-[88px]">
        <SectionLabel index="01" title="About" />
        <Markdown className="mt-4 font-serif text-[21px] leading-[1.6] text-foreground/90 [&_p]:m-0 [&_strong]:font-medium">
          {DATA.summary}
        </Markdown>
      </section>

      {/* Work */}
      <section id="work" className="rv mt-[72px] scroll-mt-16">
        <SectionLabel index="02" title="Work" />
        {DATA.work.map((work) => (
          <details key={work.company} className="border-b border-border">
            <summary className="row flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-4 text-[17px]">
              <span>
                {work.company} <span className="text-muted-foreground">· {work.title}</span>
              </span>
              <span className="text-[15px] text-muted-foreground">
                {work.start} – {work.end}{" "}
                <span className="arw text-brand" aria-hidden="true">
                  →
                </span>
              </span>
            </summary>
            <Markdown className="pb-5 text-[15px] leading-[1.7] text-muted-foreground [&_p]:mb-3 [&_strong]:font-medium [&_strong]:text-foreground">
              {work.description}
            </Markdown>
          </details>
        ))}
        <p className="mt-3 text-[13px] text-muted-foreground">Open a role to see what I worked on.</p>
      </section>

      {/* Projects */}
      <section id="projects" className="rv mt-[72px] scroll-mt-16">
        <SectionLabel index="03" title="Projects" />
        {DATA.projects.map((project) => {
          const { name, subtitle } = splitTitle(project.title);
          return (
            <Link
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="row flex items-center justify-between gap-4 border-b border-border py-4"
            >
              <span className="min-w-0">
                <span className="block text-[17px] font-medium">
                  {name}
                  {subtitle ? (
                    <span className="font-normal text-muted-foreground"> · {subtitle}</span>
                  ) : null}
                </span>
                <span className="mt-1 block text-[15px] leading-[1.6] text-muted-foreground">
                  {project.technologies.join(" · ")}
                </span>
              </span>
              <span className="arw text-brand" aria-hidden="true">
                →
              </span>
            </Link>
          );
        })}
      </section>

      {/* Achievements */}
      <section id="achievements" className="rv mt-[72px]">
        <SectionLabel index="04" title="Achievements" />
        {DATA.hackathons.map((h) => (
          <div
            key={h.title + h.dates}
            className="row flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-border py-4"
          >
            <span className="text-[17px]">
              {h.title} <span className="text-muted-foreground">· {h.win}</span>
              <span className="mt-1 block text-[15px] text-muted-foreground">{h.location}</span>
            </span>
            <span className="text-[15px] text-muted-foreground">{h.dates}</span>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section id="skills" className="rv mt-[72px]">
        <SectionLabel index="05" title="Skills" />
        <dl className="m-0">
          {Object.entries(DATA.skillsByCategory).map(([category, skills]) => (
            <div
              key={category}
              className="grid gap-1 border-b border-border py-3.5 sm:grid-cols-[160px_1fr] sm:gap-4"
            >
              <dt className="text-[15px] font-medium">{category}</dt>
              <dd className="m-0 text-[15px] leading-[1.6] text-muted-foreground">
                {skills.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Education */}
      <section id="education" className="rv mt-[72px]">
        <SectionLabel index="06" title="Education" />
        {DATA.education.map((e) => (
          <div
            key={e.school}
            className="row flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-border py-4"
          >
            <span className="text-[17px]">
              {e.school}
              <span className="mt-1 block text-[15px] text-muted-foreground">{e.degree}</span>
            </span>
            <span className="text-[15px] text-muted-foreground">
              {e.start} – {e.end}
            </span>
          </div>
        ))}
      </section>

      {/* Writing */}
      <section id="writing" className="rv mt-[72px]">
        <SectionLabel index="07" title="Writing" />
        <Link
          href="/blogs"
          className="row flex items-center justify-between gap-4 border-b border-border py-4"
        >
          <span className="font-serif text-[21px]">Notes on DSA and programming fundamentals</span>
          <span className="arw text-brand" aria-hidden="true">
            →
          </span>
        </Link>
      </section>

      {/* Contact */}
      <section id="contact" className="rv mt-24 flex flex-col items-start gap-5">
        <h2 className="m-0 font-serif text-[clamp(32px,6vw,44px)] font-medium leading-[1.15]">
          Have something in mind? <em className="text-brand">Say hello.</em>
        </h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="btn-pill inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-foreground px-[22px] text-[15px] font-medium"
          >
            {DATA.contact.email} <span aria-hidden="true">→</span>
          </a>
          <a
            href={`tel:+91${DATA.contact.tel}`}
            className="ul text-[15px] text-muted-foreground hover:text-foreground"
          >
            +91 {DATA.contact.tel}
          </a>
        </div>
      </section>

      <footer className="mt-[88px] flex flex-wrap justify-between gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {DATA.name} · {city}
        </span>
        <a href="#" className="ul hover:text-foreground">
          Back to top ↑
        </a>
      </footer>
    </main>
  );
}
