import Image from "next/image";
import { Crown, Megaphone, Trophy, Users } from "lucide-react";
import { HERO_IMAGES } from "@/data/site";
import { Reveal } from "./decor";

/** My Journey — V15: the user did not like the V14 checklist either,
 *  so the section is rebuilt as the infographic image he sent
 *  ("Infographic Template Design"), recreated in code, never pasted.
 *  Four cards in one row. Each card is white with a coloured panel
 *  behind it, offset up-right so it peeks out at the top, the right
 *  side and the bottom-right corner — the reference's layered look.
 *  Inside: a line icon at the top, the step title (uppercase), small
 *  centred text, and a coloured circle with the number at the bottom.
 *  Colours are the image's own four (blue, teal, purple, pink) —
 *  unlike the earlier blue-only palette, because the design is the
 *  image's. Same four CV steps, same texts. The headline stays
 *  centred on top, one line; the background stays plain white; the
 *  avatar sign-off stays below.
 *  Hover (the user asked for it properly): the card lifts and its
 *  shadow deepens, the coloured backing slides further out, the icon
 *  grows and tilts and takes the card's colour, the number circle
 *  grows, and the title takes the card's colour — all 500ms, smooth
 *  cubic-bezier. NOTE: headless Chrome cannot exercise hover
 *  (it reports hover:hover = false), so the hover is proven by the
 *  rules in the built CSS, not by a live hover — the user checks it
 *  on his own laptop. The V14 checklist pill cards, dotted
 *  connectors and left/right entrance are gone. */
const STEPS = [
  {
    no: "01",
    icon: Users,
    title: "Join GCCRC",
    text: "Joined the Gazipur Cantonment College Robotics Club and started learning robotics hands-on, with the team.",
    backing: "bg-[#4A6CF7]",
    hoverText: "group-hover:text-[#4A6CF7]",
  },
  {
    no: "02",
    icon: Megaphone,
    title: "Media Secretary",
    text: "Shaped how the club shows its work — event coverage, promotional content, and social media.",
    backing: "bg-[#1FA8B5]",
    hoverText: "group-hover:text-[#1FA8B5]",
  },
  {
    no: "03",
    icon: Trophy,
    title: "Compete",
    text: "Took part in national competitions with Team GCCRC — BUET Robo Carnival and NRC 2026, Robo Soccer Top 20.",
    backing: "bg-[#8B5CF6]",
    hoverText: "group-hover:text-[#8B5CF6]",
  },
  {
    no: "04",
    icon: Crown,
    title: "Organizing Secretary",
    text: "Now helping run the club — organizing activities, coordinating events, and supporting robotics events.",
    backing: "bg-[#EC4899]",
    hoverText: "group-hover:text-[#EC4899]",
  },
] as const;

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* headline — centred on top, as before */}
        <Reveal>
          <h2 className="text-center font-display text-[27px] leading-tight font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[40px] lg:whitespace-nowrap xl:text-[46px]">
            How I grew from a <span className="text-royal">member to a leader.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-center text-[16.5px] leading-relaxed text-slate-text">
            Four steps at the Gazipur Cantonment College Robotics Club — from joining
            the club to helping run it.
          </p>
        </Reveal>

        {/* infographic cards — four in a row, offset coloured backings */}
        <div className="relative mx-auto mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.no} delay={i * 120} from="up" className="h-full">
                <div className="group relative h-full">
                  {/* coloured backing, offset up-right — slides further out on hover */}
                  <div
                    aria-hidden="true"
                    className={`absolute -top-2.5 -right-2.5 -bottom-1.5 left-1.5 rounded-[18px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-top-4 group-hover:-right-4 ${s.backing}`}
                  />
                  <article className="relative flex h-full flex-col items-center rounded-[16px] bg-white px-6 pt-8 pb-7 text-center shadow-[0_16px_36px_rgba(7,28,73,0.10)] ring-1 ring-navy/5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:shadow-[0_28px_56px_rgba(7,28,73,0.18)]">
                    <Icon
                      className={`h-7 w-7 text-navy/75 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:-rotate-6 ${s.hoverText}`}
                      aria-hidden="true"
                    />
                    <h3
                      className={`mt-5 font-display text-[16px] leading-tight font-extrabold tracking-wide text-navy uppercase transition-colors duration-500 ${s.hoverText}`}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-slate-text">{s.text}</p>
                    <span
                      className={`mt-6 flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full font-display text-[17px] font-extrabold text-white shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:shadow-lg ${s.backing}`}
                    >
                      {s.no}
                    </span>
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* bottom sign-off: his photo + "Your robotics partner." */}
        <Reveal delay={200} className="relative mt-16 flex justify-center">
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
