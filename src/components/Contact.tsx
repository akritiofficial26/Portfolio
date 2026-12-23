import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No Formspree ID yet: open the visitor's email app with the message filled in.
    if (!profile.formspreeId) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together" muted>
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-slate-600">
            I'm open to Data Analyst roles and internships. Send me a message and I'll get back to you.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-slate-700 hover:text-accent">
                <Mail size={18} /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-700 hover:text-accent">
                <Linkedin size={18} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-700 hover:text-accent">
                <Github size={18} /> GitHub
              </a>
            </li>
          </ul>
        </div>

        <Reveal delay={120}>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Name
              <input name="name" required className={`${input} mt-1`} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input name="email" type="email" required className={`${input} mt-1`} />
            </label>
          </div>
          <label className="block text-sm font-medium text-slate-700">
            Message
            <textarea name="message" rows={5} required className={`${input} mt-1 resize-y`} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark disabled:opacity-60"
          >
            <Send size={16} /> {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "sent" && <p className="text-sm text-accent-ink">Thanks! Your message has been sent.</p>}
          {status === "error" && (
            <p className="text-sm text-red-700">Something went wrong. Please email me directly instead.</p>
          )}
        </form>
        </Reveal>
      </div>
    </Section>
  );
}
