import { ExternalLink, Github } from "lucide-react";
import { projects } from "../data/portfolio";
import ProjectChart from "./ProjectChart";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Featured analytics projects" muted>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 120} className="h-full">
          <article className="lift flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{p.summary}</p>

            <div className="mt-4">
              <ProjectChart chart={p.chart} />
            </div>

            <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
              {p.insights.map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {i}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tools.map((t) => (
                <span key={t} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex gap-4 pt-5 text-sm font-medium">
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-700 hover:text-accent">
                  <Github size={16} /> Code
                </a>
              )}
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-700 hover:text-accent">
                  <ExternalLink size={16} /> Dashboard
                </a>
              )}
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
