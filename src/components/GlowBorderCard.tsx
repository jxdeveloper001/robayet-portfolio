"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

const PRESETS: Record<string, string> = {
  ocean: "linear-gradient(135deg, rgba(22,188,235,0.45) 0%, rgba(7,59,189,0.28) 50%, rgba(22,188,235,0.45) 100%)",
  aurora: "linear-gradient(135deg, rgba(0,255,135,0.4) 0%, rgba(96,239,255,0.35) 50%, rgba(187,153,255,0.4) 100%)",
};

/**
 * Lightweight GPU-friendly luminous border wrapper (avoids per-frame
 * CSS @property --angle + blur(9px) filter repaints across scrolling marquees).
 */
export function GlowBorderCard({
  children,
  className,
  preset = "ocean",
  radius = 24,
  glowOpacity = 0.9,
}: {
  children: ReactNode;
  className?: string;
  colors?: string[];
  preset?: keyof typeof PRESETS;
  duration?: number;
  radius?: number;
  glowOpacity?: number;
}) {
  const bg = PRESETS[preset] ?? PRESETS.ocean;

  return (
    <div
      className={cn(
        "relative h-full w-full shadow-[0_10px_28px_rgba(22,188,235,0.14),0_4px_12px_rgba(7,28,73,0.06)]",
        className,
      )}
      style={{ borderRadius: radius }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[1.5px] rounded-[inherit]"
        style={{ background: bg, opacity: glowOpacity } as CSSProperties}
      />
      <div className="relative h-full w-full overflow-hidden rounded-[inherit] bg-white">{children}</div>
    </div>
  );
}

export default GlowBorderCard;
