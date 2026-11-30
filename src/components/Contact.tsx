"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, Mail, Send } from "lucide-react";
import { SITE } from "@/data/site";
import { Blob, BotDoodle, CircuitFrameCorner, CircuitRing, Dots, Gear, Reveal, Sparkle } from "./decor";

type Status = "idle" | "success" | "blocked";

interface ComposeLinks {
  gmail: string;
  mailto: string;
  signature: string;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [composeLinks, setComposeLinks] = useState<ComposeLinks | null>(null);

  const currentSignature = `${name.trim()}\0${email.trim()}\0${subject.trim()}\0${message.trim()}`;
  const isDuplicateSubmit = status === "success" && composeLinks?.signature === currentSignature;

  const handleFieldChange = (
    field: "name" | "email" | "subject" | "message",
    value: string,
    setter: (v: string) => void,
  ) => {
    setter(value);
    if (status !== "idle") setStatus("idle");
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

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
    if (isDuplicateSubmit) return;
    if (!validate()) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    const bodyText = [
      `Name: ${cleanName}`,
      "",
      `Email: ${cleanEmail}`,
      "",
      `Subject: ${cleanSubject}`,
      "",
      "Message:",
      cleanMessage,
    ].join("\n");

    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      SITE.email,
    )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyText)}`;

    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
      cleanSubject,
    )}&body=${encodeURIComponent(bodyText)}`;

    setComposeLinks({ gmail, mailto, signature: currentSignature });

    const openedWindow = window.open(gmail, "_blank", "noopener,noreferrer");
    setStatus(openedWindow ? "success" : "blocked");
  };

  const inputCls = (bad?: string) =>
    `w-full rounded-full border bg-white px-5 py-3.5 text-[15px] text-navy placeholder:text-slate-text/60 transition-colors focus:outline-none focus:ring-2 focus:ring-royal/40 ${
      bad ? "border-red-500" : "border-navy/15 focus:border-royal"
    }`;

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-white py-[110px] lg:py-[142px]">
      <div className="pointer-events-none absolute -left-16 top-24 hidden w-[260px] opacity-60 lg:block">
        <CircuitRing className="h-auto w-full" />
      </div>
      <Blob className="pointer-events-none absolute -right-20 -bottom-16 h-72 w-72 opacity-70" />
      <Dots className="pointer-events-none absolute top-12 right-8 hidden h-24 w-32 lg:block" />
      <Gear className="pointer-events-none absolute right-[16%] bottom-12 hidden h-24 w-24 opacity-40 lg:block" spin="rev" />
      <Sparkle float className="pointer-events-none absolute top-16 right-[24%] hidden h-6 w-6 lg:block" />
      <BotDoodle className="pointer-events-none absolute top-28 right-8 hidden h-16 w-16 rotate-6 opacity-70 lg:block" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl">
              Let&apos;s Connect &amp; Create Something <span className="text-royal">Meaningful.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-text">
              Have an interesting idea, robotics-related opportunity, or a technology-focused
              project? I&apos;d be happy to connect.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mx-auto mt-10 max-w-2xl sm:mt-12">
            <CircuitFrameCorner className="pointer-events-none absolute -top-11 -left-11 w-[150px] sm:-top-[52px] sm:-left-[52px] sm:w-[180px]" />
            <CircuitFrameCorner className="pointer-events-none absolute -right-11 -bottom-11 w-[150px] rotate-180 sm:-right-[52px] sm:-bottom-[52px] sm:w-[180px]" />
            <form
              onSubmit={onSubmit}
              noValidate
              className="relative z-10 rounded-[28px] border border-navy/8 bg-white p-6 shadow-[0_30px_70px_rgba(7,28,73,0.20),0_6px_18px_rgba(7,28,73,0.10)] sm:p-8 lg:p-10"
            >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-semibold text-navy">
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => handleFieldChange("name", e.target.value, setName)}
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
                  required
                  value={email}
                  onChange={(e) => handleFieldChange("email", e.target.value, setEmail)}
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
                required
                value={subject}
                onChange={(e) => handleFieldChange("subject", e.target.value, setSubject)}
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
                required
                value={message}
                onChange={(e) => handleFieldChange("message", e.target.value, setMessage)}
                placeholder="Tell Robayet about your idea or opportunity…"
                className={`${inputCls(errors.message)} resize-y !rounded-[20px]`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "err-message" : undefined}
              />
              {errors.message && (
                <p id="err-message" className="mt-1.5 text-[12.5px] text-red-600">{errors.message}</p>
              )}
            </div>

            <div className="mt-7 flex justify-center">
              <button
                type="submit"
                disabled={isDuplicateSubmit}
                className="btn-press inline-flex cursor-pointer items-center gap-2 rounded-full bg-royal px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(7,59,189,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy disabled:cursor-default disabled:bg-navy/75 disabled:hover:translate-y-0"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {isDuplicateSubmit ? "Opened in Gmail" : "Send Message"}
              </button>
            </div>

            {status === "success" && composeLinks && (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-royal/25 bg-lightcyan/70 p-4 text-[13.5px] leading-relaxed text-navy"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p>
                      Your email draft has been opened in Gmail in a new tab. Please review the
                      details and click <strong>Send</strong> inside Gmail to complete your message.
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[12.5px] font-semibold">
                      <a
                        href={composeLinks.gmail}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-royal transition-colors hover:text-navy"
                      >
                        Open Gmail again
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={composeLinks.mailto}
                        className="inline-flex items-center gap-1 text-slate-text transition-colors hover:text-navy"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Use default mail app instead
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {status === "blocked" && composeLinks && (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-royal/30 bg-offwhite p-4 text-[13.5px] leading-relaxed text-navy"
              >
                <p>
                  Your browser blocked the new tab popup. Open your prefilled draft directly below
                  and click <strong>Send</strong> inside Gmail to deliver your message:
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={composeLinks.gmail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-1.5 rounded-full bg-royal px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-navy"
                  >
                    Open Gmail Compose
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={composeLinks.mailto}
                    className="btn-press inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 py-2 text-[12.5px] font-semibold text-navy transition-colors hover:border-royal hover:text-royal"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open default email app
                  </a>
                </div>
              </div>
            )}
          </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
