import { Mail, MapPin, Phone } from "lucide-react";
import {
  achievements,
  education,
  experience,
  languages,
  profile,
  projects,
  references,
  skills,
  socials,
} from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { ExternalLink } from "./external-link";
import { LocalTime } from "./local-time";
import { Section } from "./section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-4 leading-relaxed text-ink-soft text-pretty">
        {profile.summary.slice(1).map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="font-mono text-xs leading-6 text-muted">{job.period}</p>
            <div>
              <h3 className="font-medium leading-6">
                {job.role}
                <span className="text-muted"> at </span>
                {job.url ? (
                  <ExternalLink href={job.url} className="link">
                    {job.company}
                  </ExternalLink>
                ) : (
                  job.company
                )}
              </h3>
              <p className="mt-0.5 text-sm text-muted">{job.type}</p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink-soft">
                {job.points.map((point) => (
                  <li key={point} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-muted/60">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.name}
            className="flex flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink/20"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-medium">{project.name}</h3>
              <div className="flex shrink-0 gap-3 text-sm text-ink-soft">
                {project.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href} className="link">
                    {l.label}
                  </ExternalLink>
                ))}
              </div>
            </div>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft text-pretty">{project.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted" aria-label="Tech stack">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">
        More on{" "}
        <ExternalLink href="https://github.com/abdullahaljubayer-101?tab=repositories" className="link text-ink-soft">
          GitHub
        </ExternalLink>
      </p>
    </Section>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-5">
        {skills.map((group) => (
          <div key={group.group} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium leading-6">{group.group}</dt>
            <dd className="text-[15px] leading-6 text-ink-soft">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-8">
        {education.map((e) => (
          <li key={e.school} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="font-mono text-xs leading-6 text-muted">{e.period}</p>
            <div>
              <h3 className="font-medium leading-6">{e.school}</h3>
              <p className="mt-0.5 text-[15px] text-ink-soft">
                {e.degree} <span className="text-muted">·</span> {e.detail}
              </p>
              {e.note && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{e.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function AchievementsSection() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="space-y-4">
        {achievements.map((a) => (
          <li key={a.title} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="font-mono text-xs leading-6 text-muted">{a.year ?? "—"}</p>
            <p className="text-[15px] leading-6 text-ink-soft">
              <span className="font-medium text-ink">{a.title}</span>: {a.result}
              {a.href && (
                <>
                  {" "}
                  <ExternalLink href={a.href} className="link text-sm">
                    Certificate
                  </ExternalLink>
                </>
              )}
            </p>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-sm font-medium">Languages</h3>
      <ul className="mt-3 space-y-1 text-[15px] text-ink-soft">
        {languages.map((l) => (
          <li key={l.name}>
            {l.name} <span className="text-muted">· {l.level}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ReferencesSection() {
  return (
    <Section id="references" title="References">
      <ul className="grid gap-4 sm:grid-cols-2">
        {references.map((r) => (
          <li key={r.email} className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-medium">{r.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{r.title}</p>
            <p className="mt-1 text-sm text-muted">{r.relation}</p>
            <a href={`mailto:${r.email}`} className="link mt-3 inline-block text-sm text-ink-soft">
              {r.email}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
        Have a role or a project in mind? I&apos;d like to hear about it.
      </p>

      <ul className="mt-8 space-y-4 text-[15px]">
        <li className="flex flex-wrap items-center gap-3">
          <Mail aria-hidden className="size-4 text-muted" />
          <a href={`mailto:${profile.email}`} className="link">
            {profile.email}
          </a>
          <CopyEmail email={profile.email} />
        </li>
        <li className="flex items-center gap-3">
          <Phone aria-hidden className="size-4 text-muted" />
          <a href={profile.phone.href} className="link">
            {profile.phone.display}
          </a>
        </li>
        <li className="flex flex-wrap items-center gap-3 text-ink-soft">
          <MapPin aria-hidden className="size-4 text-muted" />
          {profile.location}
          <span className="text-sm text-muted">
            <LocalTime timeZone={profile.timeZone} />
          </span>
        </li>
      </ul>

      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-soft">
        {socials.map((s) => (
          <li key={s.label}>
            <ExternalLink href={s.href} className="link">
              {s.label}
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
