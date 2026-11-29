import Image from "next/image";
import { Crown, Megaphone, Trophy, Users } from "lucide-react";
import { HERO_IMAGES } from "@/data/site";
import { Reveal } from "./decor";

/** My Journey — V14: the user did not like the V13 hexagon
 *  background ("design nai") — the whole section is rebuilt as the
 *  checklist image he sent ("Steps to create a checklist"), recreated
 *  in code, never pasted. Plain white background, NO effect, NO logo
 *  above the headline. The headline stays centred on top, exactly as
 *  it was. The four steps are pill cards with a coloured number cap on
 *  alternating ends (odd = number right, even = number left), the icon
 *  on the opposite side from the number, dotted connector segments
 *  between the cards, and a smooth left/right entrance on scroll
 *  (Reveal from="left"/"right", 0.9s power3.out). Cap colours are the
 *  site's blues: cyan, royal, teal, navy — the reference's blue/teal
 *  progression in our palette. Content is the same four CV steps.
 *  The V13 hexagon tile + corner clusters and the V12 dashed curve
 *  are gone; the avatar sign-off stays. */
const STEPS = [
  {
    no: "01",
    icon: Users,
    title: "Join GCCRC",
    text: "Joined the Gazipur Cantonment College Robotics Club and started learning robotics hands-on, with the team.",
    cap: "bg-cyan-bright",
    side: "right",
  },
  {
    no: "02",
    icon: Megaphone,
    title: "Media Secretary",
    text: "Shaped how the club shows its work — event coverage, promotional content, and social media.",
    cap: "bg-royal",
    side: "left",
  },
  {
    no: "03",
    icon: Trophy,
    title: "Compete",
    text: "Took part in national competitions with Team GCCRC — BUET Robo Carnival and NRC 2026, Robo Soccer Top 20.",
    cap: "bg-[#0E7490]",
    side: "right",
  },
  {
    no: "04",
    icon: Crown,
    title: "Organizing Secretary",
    text: "Now helping run the club — organizing activities, coordinating events, and supporting robotics events.",
    cap: "bg-navy",
    side: "left",
  },
] as const;

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* headline — centred on top, as before, no logo above it */}
        <Reveal>
          <h2 className="text-center font-display text-[27px] leading-tight font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[40px] lg:whitespace-nowrap xl:text-[46px]">
            How I grew from a <span className="text-royal">member to a leader.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-center text-[16.5px] leading-relaxed text-slate-text">
            Four steps at the Gazipur Cantonment College Robotics Club — from joining
            the club to helping run it.
          </p>
        </Reveal>

        {/* checklist pill cards — alternating sides, dotted connectors */}
        <div className="relative mx-auto mt-14 flex max-w-3xl flex-col gap-8">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const numberRight = s.side === "right";
            return (
              <div key={s.no} className="contents">
                {/* dotted connector above every card except the first,
                    alternating sides like the reference */}
                {i > 0 && (
                  <div
                    aria-hidden="true"
                    className={`h-0 w-[160px] border-t-2 border-dotted border-slate-300 ${
                      STEPS[i - 1].side === "right" ? "ml-[22%] self-start" : "mr-[22%] self-end"
                    }`}
                  />
                )}
                <Reveal
                  delay={i * 120}
                  from={numberRight ? "right" : "left"}
                  className={`flex justify-center ${numberRight ? "lg:justify-end" : "lg:justify-start"}`}
                >
                  <article className="group relative flex w-[min(600px,92vw)] items-stretch overflow-hidden rounded-[40px] bg-white shadow-[0_16px_36px_rgba(7,28,73,0.10)] ring-1 ring-navy/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(7,28,73,0.16)] lg:w-[600px]">
                    {!numberRight && (
                      <div className={`flex w-[84px] shrink-0 items-center justify-center sm:w-[104px] ${s.cap}`}>
                        <span className="font-display text-[28px] leading-none font-extrabold text-white sm:text-[34px]">{s.no}</span>
                      </div>
                    )}
                    <div className={`flex flex-1 items-center gap-5 py-5 ${numberRight ? "pr-2 pl-7" : "pr-7 pl-2"}`}>
                      {numberRight && <Icon className="h-7 w-7 shrink-0 text-navy/70" aria-hidden="true" />}
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-[20px] leading-tight font-bold text-navy">{s.title}</h3>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-slate-text">{s.text}</p>
                      </div>
                      {!numberRight && <Icon className="h-7 w-7 shrink-0 text-navy/70" aria-hidden="true" />}
                    </div>
                    {numberRight && (
                      <div className={`flex w-[84px] shrink-0 items-center justify-center sm:w-[104px] ${s.cap}`}>
                        <span className="font-display text-[28px] leading-none font-extrabold text-white sm:text-[34px]">{s.no}</span>
                      </div>
                    )}
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* the reference's bottom sign-off: his photo + "Your robotics partner." */}
        <Reveal delay={200} className="relative mt-14 flex justify-center">
          <div className="flex items-center gap-4">
            <Image
              src={HERO_IMAGES[0].src}
              alt={HERO_IMAGES[0].alt}
              width={128}
              height={128}
              className="h-16 w-16 rounded-full object-cover object-top ring-4 ring-white shadow-[0_10px_24px_rgba(7,28,73,0.25)]"
            />
            <p className="font-display text-[15px] leading-snug font-semibold text-navy">
              Your
              <br />
              <span className="text-royal">robotics partner.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
