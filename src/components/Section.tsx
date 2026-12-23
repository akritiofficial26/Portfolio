import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  muted?: boolean;
};

export default function Section({ id, eyebrow, title, children, muted }: Props) {
  return (
    <section id={id} className={muted ? "bg-violet-50/40" : "bg-white"}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
          <div aria-hidden className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-violet-400" />
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
