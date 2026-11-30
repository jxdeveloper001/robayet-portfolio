"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { CircuitRing, Dots, EyebrowPill, Gear, Reveal, Sparkle, WavyLines } from "./decor";
import DetailModal from "./DetailModal";

interface AchievementCardData {
  id: "left" | "right";
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  venue: string;
  tags: readonly string[];
}

const ACHIEVEMENT_CERTIFICATES: Record<"left" | "right", AchievementCardData> = {
  left: {
    id: "left",
    image: "/achievements/nrc-2026.jpg",
    alt: "Certificate of Participation for Md. Robayet Hossain in Robo Soccer at National Robotics Championship 2026, IUBAT Campus",
    eyebrow: "National Robotics Competition",
    title: "National Robotics Championship (NRC) 2026",
    subtitle: "Robo Soccer · Line Following Robot · IUBAT",
    venue: "IUBAT",
    tags: ["Robo Soccer", "Line Following Robot"],
  },
  right: {
    id: "right",
    image: "/achievements/buet-robo-carnival.jpg",
    alt: "Certificate of Participation for Robayet Hossain of Team GCCRC in Fire Fighting Bot Competition at NWPGCL BUET Robo Carnival 2026",
    eyebrow: "National Robotics Competition",
    title: "NWPGCL BUET Robo Carnival",
    subtitle: "Fire Fighting Bot · BUET Campus",
    venue: "BUET Campus",
    tags: ["Fire Fighting Bot"],
  },
};

function AchievementImageCard({
  card,
  onSelect,
}: {
  card: AchievementCardData;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-haspopup="dialog"
      aria-label={`View certificate details for ${card.title}`}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[22px] border border-navy/10 bg-offwhite/70 p-3 text-left shadow-[0_10px_28px_rgba(7,28,73,0.07)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-royal/30 hover:bg-white hover:shadow-[0_22px_46px_rgba(7,28,73,0.13)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-white ring-1 ring-navy/8">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 380px"
          className="object-contain p-1 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="px-2 pt-4 pb-1.5">
        <h3 className="font-display text-[16.5px] leading-snug font-bold text-navy transition-colors duration-300 group-hover:text-royal">
          {card.title}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-snug text-slate-text">{card.subtitle}</p>
      </div>
    </button>
  );
}

export default function Achievements() {
  const [selected, setSelected] = useState<AchievementCardData | null>(null);

  return (
    <section id="achievements" className="relative scroll-mt-20 overflow-hidden bg-offwhite/60 py-20 lg:py-28">
      <Dots className="absolute top-10 left-6 hidden h-24 w-32 lg:block" />
      <WavyLines className="pointer-events-none absolute top-6 right-0 hidden w-[340px] opacity-[0.14] lg:block" />
      <Sparkle float className="absolute top-20 right-[12%] hidden h-6 w-6 lg:block" />
      <Gear className="pointer-events-none absolute -left-8 bottom-40 hidden h-24 w-24 opacity-50 lg:block" spin="rev" />
      <div className="absolute -right-14 bottom-8 hidden w-[280px] opacity-60 lg:block">
        <CircuitRing className="h-auto w-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="card-float-sm relative overflow-hidden rounded-[32px] bg-white px-6 py-10 sm:px-10 lg:px-10 lg:py-14">
            <div className="grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_minmax(320px,1.05fr)_1fr] lg:gap-7 xl:gap-10">
              {/* LEFT: National Robotics Championship (NRC) 2026 */}
              <div className="order-2 h-full lg:order-1">
                <AchievementImageCard
                  card={ACHIEVEMENT_CERTIFICATES.left}
                  onSelect={() => setSelected(ACHIEVEMENT_CERTIFICATES.left)}
                />
              </div>

              {/* CENTER: Exact preserved heading and description */}
              <div className="order-1 self-center text-center sm:col-span-2 lg:order-2 lg:col-span-1">
                <EyebrowPill tone="cyan">Achievements</EyebrowPill>
                <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-[44px]">
                  Learning Through
                  <br />
                  <span className="text-slate-text/60">Competition.</span>
                </h2>
                <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-slate-text">
                  National robotics competitions, taken part in as a member of Team GCCRC.
                </p>
              </div>

              {/* RIGHT: NWPGCL BUET Robo Carnival */}
              <div className="order-3 h-full lg:order-3">
                <AchievementImageCard
                  card={ACHIEVEMENT_CERTIFICATES.right}
                  onSelect={() => setSelected(ACHIEVEMENT_CERTIFICATES.right)}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        titleId="achievement-dialog-title"
        closeLabel="Close achievement details"
        eyebrow={selected?.eyebrow}
        title={selected?.title ?? ""}
        maxWidthClass="max-w-2xl"
        media={
          selected && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-offwhite ring-1 ring-navy/10">
              <Image
                src={selected.image}
                alt={selected.alt}
                fill
                sizes="(max-width: 768px) 92vw, 672px"
                className="object-contain p-2"
              />
            </div>
          )
        }
      >
        {selected && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-lightcyan px-3.5 py-1.5 text-[12.5px] font-semibold text-royal"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy">
              <MapPin className="h-4 w-4 text-royal" aria-hidden="true" />
              {selected.venue}
            </span>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
