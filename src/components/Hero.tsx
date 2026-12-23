import { useState } from "react";
import { BarChart3, Database, Download, Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import { highlights, profile } from "../data/portfolio";
import CountUp from "./CountUp";
import Typewriter from "./Typewriter";

const badgeIcons = [Sparkles, BarChart3, Database];
// Where each floating badge sits around the photo
const badgePositions = [
  "left-2 top-6 sm:-left-10",
  "right-2 bottom-24 sm:-right-8 float-delay",
  "left-6 bottom-6 sm:-left-6",
];

function Photo() {
  const [failed, setFailed] = useState(false);
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-500 text-6xl font-bold text-white">
        {initials}
      </div>
    );
  }
  return (
    <img
      src={profile.photo}
      alt={`Portrait of ${profile.name}`}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-violet-50/70 to-white">
      {/* soft background shapes */}
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 md:grid-cols-[1.25fr_1fr] md:py-24">
        <div className="reveal is-visible">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-3 py-1 text-xs font-medium text-accent-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to Data Analyst roles
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Hi, I'm {profile.name}
            <span className="mt-2 block min-h-[2.5em] text-accent sm:min-h-[1.25em]">
              <Typewriter words={profile.roles} />
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-slate-600">{profile.tagline}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin size={16} /> {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-accent-dark"
            >
              View projects
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Download size={16} /> Download resume
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {[
              { href: profile.github, label: "GitHub", Icon: Github, external: true },
              { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin, external: true },
              { href: `mailto:${profile.email}`, label: "Email", Icon: Mail, external: false },
            ].map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Photo card with floating stat badges */}
        <div className="relative mx-auto w-full max-w-[300px] sm:max-w-sm">
          <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-3 rotate-2 sm:translate-x-4 sm:translate-y-4 sm:rotate-3 rounded-3xl bg-gradient-to-br from-indigo-200 to-violet-200" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-white bg-violet-100 shadow-xl shadow-indigo-100">
            <Photo />
          </div>

          {highlights.map((h, i) => {
            const Icon = badgeIcons[i % badgeIcons.length];
            return (
              <div
                key={h.label}
                className={`float absolute flex items-center gap-3 rounded-xl border border-slate-100 bg-white/95 px-3.5 py-2.5 shadow-lg shadow-indigo-100 backdrop-blur ${badgePositions[i % badgePositions.length]}`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={16} />
                </span>
                <span>
                  <span className="block text-base font-bold leading-none text-slate-900">
                    <CountUp value={h.value} />
                  </span>
                  <span className="mt-1 block text-[11px] text-slate-500">{h.label}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
