import { Award, BookOpen, Briefcase, ExternalLink, GraduationCap, Users } from "lucide-react";
import {
  about,
  certifications,
  education,
  experience,
  leadership,
  research,
  skills,
} from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-slate-600">
        {about.map((p, i) => (
          <Reveal key={p} delay={i * 120}>
            <p>{p}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I work with" muted>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 100} className="h-full">
          <div className="lift h-full rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-slate-900">{s.group}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-ink">
                  {i}
                </span>
              ))}
            </div>
          </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function TimelineItem({ icon, title, sub, period, points }: {
  icon: React.ReactNode;
  title: string;
  sub: string;
  period: string;
  points: string[];
}) {
  return (
    <Reveal>
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">{icon}</div>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-500">{period}</p>
        </div>
        <p className="text-sm text-slate-600">{sub}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
    </Reveal>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Experience & leadership">
      <div className="max-w-3xl space-y-10">
        {experience.map((e) => (
          <TimelineItem key={e.role} icon={<Briefcase size={20} />} title={e.role} sub={`${e.org} · ${e.location}`} period={e.period} points={e.points} />
        ))}
        <TimelineItem icon={<Users size={20} />} title={leadership.role} sub={leadership.org} period={leadership.period} points={leadership.points} />
      </div>
    </Section>
  );
}

export function Research() {
  return (
    <Section id="research" eyebrow="Research" title="Publications" muted>
      <div className="grid gap-5 md:grid-cols-2">
        {research.map((r, i) => (
          <Reveal key={r.title} delay={i * 120} className="h-full">
          <article className="lift h-full rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-accent">
              <BookOpen size={16} /> {r.venue}
            </div>
            <h3 className="mt-2 font-semibold text-slate-900">{r.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{r.description}</p>
          </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Certifications & education">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={(i % 3) * 100} className="h-full">
          <div className="lift flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5">
            <Award size={22} className="text-accent" />
            <h3 className="mt-3 font-semibold text-slate-900">{c.name}</h3>
            <p className="mt-1 text-sm text-slate-500">
              {c.issuer} · {c.year}
            </p>
            {c.url && (
              <a href={c.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-accent hover:underline">
                View credential <ExternalLink size={14} />
              </a>
            )}
          </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
      <div className="lift flex gap-4 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <GraduationCap size={20} />
        </div>
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-semibold text-slate-900">{education.degree}</h3>
            <p className="text-sm text-slate-500">{education.period}</p>
          </div>
          <p className="text-sm text-slate-600">
            {education.school} · {education.location}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            <span className="font-medium text-slate-800">Awards:</span> {education.awards.join(" · ")}
          </p>
        </div>
      </div>
      </Reveal>
    </Section>
  );
}
