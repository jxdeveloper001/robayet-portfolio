import Image from "next/image";
import { HERO_IMAGES, SITE } from "@/data/site";
import { Reveal } from "./decor";

/** My Journey — V12: the section is rebuilt as a clone of the user's
 *  skale reference ("How to Build Trust on Your Website") — recreated
 *  in code, never pasted as an image. Lined-paper background, centred
 *  headline on ONE line, five pinned notes in a zigzag joined by a
 *  dashed curve, and Robayet's photo + "Your robotics partner." at the
 *  end. Content, heading and colours are OURS: the same four steps from
 *  the CV (Join GCCRC → Media Secretary → Compete → Organizing
 *  Secretary), the same headline, navy/royal/cyan only — the reference's
 *  peach/blue/lavender tints and orange/blue/purple pins are mapped to
 *  royal/cyan/navy tints and pins. The old 4-column card grid, the
 *  DashedPath (which never drew) and the "Ready for the next challenge!"
 *  note are gone. */
const STEPS = [
  {
    no: "01",
    title: "Join GCCRC",
    text: "Joined the Gazipur Cantonment College Robotics Club and started learning robotics hands-on, with the team.",
    tilt: "-rotate-[2deg]",
    pos: "lg:left-[6%] lg:top-0",
    pin: "#073BBD",
    tint: "bg-royal/10",
    num: "text-royal",
  },
  {
    no: "02",
    title: "Media Secretary",
    text: "Shaped how the club shows its work — event coverage, promotional content, and social media.",
    tilt: "rotate-[2.5deg]",
    pos: "lg:left-[62%] lg:top-[150px]",
    pin: "#16BCEB",
    tint: "bg-cyan-bright/15",
    num: "text-cyan-bright",
  },
  {
    no: "03",
    title: "Compete",
    text: "Took part in national competitions with Team GCCRC — BUET Robo Carnival and NRC 2026, Robo Soccer Top 20.",
    tilt: "-rotate-[2.5deg]",
    pos: "lg:left-[10%] lg:top-[330px]",
    pin: "#071C49",
    tint: "bg-navy/10",
    num: "text-navy",
  },
  {
    no: "04",
    title: "Organizing Secretary",
    text: "Now helping run the club — organizing activities, coordinating events, and supporting robotics events.",
    tilt: "rotate-[2deg]",
    pos: "lg:left-[58%] lg:top-[480px]",
    pin: "#073BBD",
    tint: "bg-royal/10",
    num: "text-royal",
  },
] as const;

/** A glossy pushpin: radial-gradient head in the card's pin colour,
 *  with a white highlight dot — the reference's pin, in our colours. */
function Pin({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-[15px] left-1/2 z-10 h-[30px] w-[30px] -translate-x-1/2 rounded-full shadow-[0_6px_12px_rgba(7,28,73,0.35)]"
      style={{
        background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.15) 35%, transparent 60%), ${color}`,
      }}
    >
      <span className="absolute top-[5px] left-[6px] h-[7px] w-[7px] rounded-full bg-white/80" />
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      {/* lined notebook paper, like the reference — faint rules, whole section */}
      <div aria-hidden="true" className="paper-lines pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* header — monogram in the reference's logo slot, headline on ONE line, centred */}
        <Reveal>
          <div className="flex justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-royal font-display text-sm font-bold tracking-wider text-white shadow-[0_10px_24px_rgba(7,59,189,0.35)]">
              {SITE.monogram}
            </span>
          </div>
          <h2 className="mt-6 text-center font-display text-[27px] leading-tight font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[40px] lg:whitespace-nowrap xl:text-[46px]">
            How I grew from a <span className="text-royal">member to a leader.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-center text-[16.5px] leading-relaxed text-slate-text">
            Four steps at the Gazipur Cantonment College Robotics Club — from joining
            the club to helping run it.
          </p>
        </Reveal>

        {/* the zigzag — pinned notes + dashed curve (desktop), stacked (mobile) */}
        <div className="relative mx-auto mt-16 max-w-6xl lg:mt-20">
          {/* mobile: vertical dashed connector down the middle, behind the stack */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 border-l-2 border-dashed border-slate-300 lg:hidden"
          />
          {/* desktop: the dashed curve snaking from card to card */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1152 880"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <path
              d="M 395 130 C 540 130 620 200 708 268 S 520 420 442 458 S 600 550 664 600 S 730 740 758 798"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.5"
              strokeDasharray="7 9"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative flex flex-col items-center gap-12 lg:block lg:h-[880px]">
            {STEPS.map((s, i) => (
              <Reveal
                key={s.no}
                delay={i * 120}
                from="tilt"
                className={`relative w-[min(340px,88vw)] lg:absolute lg:w-[320px] ${s.pos}`}
              >
                <article
                  className={`group relative rounded-[22px] bg-white p-3 shadow-[0_18px_40px_rgba(7,28,73,0.12)] transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_28px_56px_rgba(7,28,73,0.18)] ${s.tilt}`}
                >
                  <Pin color={s.pin} />
                  <div className={`rounded-[16px] px-5 pt-6 pb-6 ${s.tint}`}>
                    <p className={`font-hand text-[30px] leading-none font-semibold ${s.num}`}>{s.no}</p>
                    <h3 className="mt-2 font-display text-[21px] leading-tight font-bold text-navy">{s.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-slate-text">{s.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* the reference's bottom sign-off: his photo + "Your robotics partner." */}
            <Reveal
              delay={480}
              className="relative flex justify-center lg:absolute lg:top-[780px] lg:left-[63%] lg:justify-start"
            >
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
        </div>
      </div>
    </section>
  );
}
