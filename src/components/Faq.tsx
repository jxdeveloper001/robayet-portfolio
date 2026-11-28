"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { EyebrowPill, Gear, Reveal, Sparkle, WavyLines } from "./decor";
import DecryptHeading from "./DecryptHeading";

/** FAQ — Alchemy's two-column accordion. Every answer is a fact already
 *  on the site (CV / site.ts); nothing is invented. One item starts open,
 *  like the video. */
const FAQS = [
  {
    q: "What is GCCRC?",
    a: "The Gazipur Cantonment College Robotics Club. Robayet is its Organizing Secretary (current role); before that he served as Media Secretary.",
  },
  {
    q: "Which competitions has Robayet taken part in?",
    a: "The NWPGCL BUET Robo Carnival with a fire-fighting robot as part of Team GCCRC, and the National Robotics Championship 2026 at IUBAT in Robo Soccer and Line Following Robot — the Robo Soccer team reached the Top 20.",
  },
  {
    q: "What is Robayet studying?",
    a: "HSC Science at Gazipur Cantonment College, expected 2027. He completed his SSC in 2025 at Bhawal Mirzapur Public School and College with a GPA of 4.50 / 5.00.",
  },
  {
    q: "What technologies does Robayet work with?",
    a: "Python (basic) and HTML (basic), Arduino- and ESP32-based development exposure, and Prompt Engineering as user-provided experience.",
  },
  {
    q: "How can I contact Robayet?",
    a: "By email at robayatratul@gmail.com or by phone at +880 1944-298075. The contact form at the bottom of this page sends a message the same way.",
  },
  {
    q: "Are the project photos real?",
    a: "Not yet — the project images are temporary placeholders. Real robot photos will replace them as soon as they are available.",
  },
] as const;

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      <WavyLines className="pointer-events-none absolute top-8 left-0 hidden w-[320px] opacity-[0.14] lg:block" />
      <Sparkle float className="absolute top-20 right-[10%] hidden h-6 w-6 lg:block" />
      <Gear className="pointer-events-none absolute -right-8 bottom-16 hidden h-28 w-28 opacity-40 lg:block" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <EyebrowPill tone="cyan">FAQ</EyebrowPill>
          <DecryptHeading
            className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl"
            segments={[
              { text: "Have more questions", br: true },
              { text: "about " },
              { text: "Robayet?", cls: "text-royal" },
            ]}
          />
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-slate-text">
            Answers about his work, competitions, and studies — everything below is
            taken from his CV and the facts on this site.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-x-10 gap-y-2 md:grid-cols-2">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 80}>
                <div className="border-b border-navy/10">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className={`text-[16.5px] font-semibold transition-colors duration-300 ${
                        isOpen ? "text-royal" : "text-navy group-hover:text-royal"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-royal bg-royal text-white"
                          : "border-navy/15 text-navy group-hover:border-royal group-hover:text-royal"
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="faq-answer" data-open={isOpen}>
                    <div>
                      <p className="pr-10 pb-6 text-[15px] leading-relaxed text-slate-text">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
