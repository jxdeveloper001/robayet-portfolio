"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, Phone, Send } from "lucide-react";
import { SITE } from "@/data/site";
import { Blob, BotDoodle, CircuitRing, Dots, EyebrowPill, Gear, Parallax, Reveal, Sparkle } from "./decor";
import DecryptHeading from "./DecryptHeading";
import SonarGrid from "./SonarGrid";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Please enter a valid email address.";
    if (subject.trim().length < 2) e.subject = "Please enter a subject.";
    if (message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (status === "loading") return;
    if (!validate()) return;
    setStatus("loading");
    // No backend is configured for this portfolio. The honest fallback:
    // compose the message in the visitor's own email app via mailto.
    const body = encodeURIComponent(
      `Hi Robayet,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
    );
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject.trim()}`,
    )}&body=${body}`;
    window.setTimeout(() => {
      window.location.href = href;
      setStatus("success");
    }, 700);
  };

  const inputCls = (bad?: string) =>
    `w-full rounded-full border bg-white px-5 py-3.5 text-[15px] text-navy placeholder:text-slate-text/60 focus:outline-none focus:ring-2 focus:ring-royal/40 ${
      bad ? "border-red-500" : "border-navy/15 focus:border-royal"
    }`;

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      {/* V9 — sonar grid background (21st.dev Sonar Grid language):
          pointer/tap sends rings out, dots light up as a ring passes. */}
      <SonarGrid className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
      {/* circuit-ring artwork, drawn in code, floating + glowing beside the form — V4: lighter */}
      <Parallax speed={-0.06} className="absolute -left-16 top-24 hidden w-[260px] opacity-60 lg:block">
        <CircuitRing className="h-auto w-full" />
      </Parallax>
      <Blob className="absolute -right-20 -bottom-16 h-72 w-72 opacity-70" />
      <Dots className="absolute top-12 right-8 hidden h-24 w-32 lg:block" />
      <Gear className="pointer-events-none absolute right-[38%] bottom-10 hidden h-24 w-24 opacity-40 lg:block" spin="rev" />
      <Sparkle float className="absolute top-16 right-[30%] hidden h-6 w-6 lg:block" />
      <BotDoodle className="pointer-events-none absolute top-28 right-8 hidden h-16 w-16 rotate-6 opacity-70 lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <EyebrowPill tone="cyan">Contact</EyebrowPill>
          <DecryptHeading
            className="mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl"
            segments={[
              { text: "Let's Connect & Create Something " },
              { text: "Meaningful.", cls: "text-royal" },
            ]}
          />
          <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-slate-text">
            Have an interesting idea, robotics-related opportunity, or a technology-focused
            project? I&apos;d be happy to connect.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Direct contact */}
          <Reveal className="h-full" from="left">
            <div className="flex h-full flex-col gap-4">
              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-center gap-4 rounded-[20px] border border-navy/10 bg-white p-5 shadow-[0_8px_24px_rgba(7,28,73,0.06)] transition-all hover:-translate-y-1 hover:border-royal/50 hover:shadow-[0_16px_36px_rgba(7,28,73,0.12)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lightcyan transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-royal">
                  <Mail className="h-5 w-5 text-royal transition-colors group-hover:text-white" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[11px] font-bold tracking-[0.18em] text-slate-text uppercase">Email</span>
                  <span className="mt-0.5 block text-[15px] font-semibold break-all text-navy">{SITE.email}</span>
                </span>
              </a>
              <a
                href={SITE.phoneHref}
                className="group flex items-center gap-4 rounded-[20px] border border-navy/10 bg-white p-5 shadow-[0_8px_24px_rgba(7,28,73,0.06)] transition-all hover:-translate-y-1 hover:border-royal/50 hover:shadow-[0_16px_36px_rgba(7,28,73,0.12)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lightcyan transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-royal">
                  <Phone className="h-5 w-5 text-royal transition-colors group-hover:text-white" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[11px] font-bold tracking-[0.18em] text-slate-text uppercase">Phone</span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-navy">{SITE.phone}</span>
                </span>
              </a>
              <div className="tech-grid flex-1 rounded-[20px] border border-navy/10 bg-navy p-6 text-white">
                <p className="font-mono text-[10px] tracking-[0.28em] text-cyan-bright uppercase">
                  // response
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/80">
                  Messages sent through the form open in your own email app — there is no
                  server inbox behind this site yet. For the fastest reply, email directly.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} from="right">
            <form onSubmit={onSubmit} noValidate className="card-float rounded-[28px] border border-navy/8 bg-white p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-semibold text-navy">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputCls(errors.name)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "err-name" : undefined}
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1.5 text-[12.5px] text-red-600">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-[13px] font-semibold text-navy">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputCls(errors.email)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "err-email" : undefined}
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1.5 text-[12.5px] text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-[13px] font-semibold text-navy">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Robotics collaboration, competition, idea…"
                  className={inputCls(errors.subject)}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "err-subject" : undefined}
                />
                {errors.subject && (
                  <p id="err-subject" className="mt-1.5 text-[12.5px] text-red-600">{errors.subject}</p>
                )}
              </div>
              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-semibold text-navy">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell Robayet about your idea or opportunity…"
                  className={`${inputCls(errors.message)} resize-y !rounded-[20px]`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "err-message" : undefined}
                />
                {errors.message && (
                  <p id="err-message" className="mt-1.5 text-[12.5px] text-red-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-press mt-6 inline-flex items-center gap-2 rounded-full bg-royal px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(7,59,189,0.35)] transition-all hover:-translate-y-0.5 hover:bg-navy disabled:cursor-wait disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Opening your email app…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <p role="status" className="mt-5 flex items-start gap-2.5 rounded-2xl border border-royal/30 bg-lightcyan p-4 text-[14px] leading-relaxed text-navy">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  Your email app should now be open with the message ready to send. If it
                  didn&apos;t open, email Robayet directly at {SITE.email}.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="mt-5 border border-red-300 bg-red-50 p-4 text-[14px] text-red-700">
                  Something went wrong opening your email app. Please email Robayet directly at{" "}
                  {SITE.email}.
                </p>
              )}
              <p className="mt-4 text-[12.5px] leading-relaxed text-slate-text">
                This form has no backend — it composes an email in your own mail app instead of
                pretending a message was sent.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
