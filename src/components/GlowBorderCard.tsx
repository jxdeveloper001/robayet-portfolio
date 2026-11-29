"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Vengeance UI's Glow Border Card — a CSS-only rotating conic glow
 *  around any content. Adapted: the card is a fluid wrapper (width 100%,
 *  height auto) instead of a fixed square, the `ocean` preset is the
 *  default so the glow stays in Robayet's blues, and the rotating conic
 *  itself lives in globals.css (.glow-conic + @property --angle). */
const PRESETS: Record<string, string[]> = {
  ocean: ["#006699", "#1177aa", "#2288bb", "#3399cc", "#44aadd", "#55bbee", "#66ccff", "#44bbee", "#2299cc", "#006699"],
  aurora: ["#00ff87", "#22ffaa", "#44ffcc", "#60efff", "#88ddff", "#bb99ff", "#dd77ee", "#ff68f0", "#ff55cc", "#00ff87"],
};

export function GlowBorderCard({
  children,
  className,
  colors,
  preset = "ocean",
  duration = 5,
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
  const list = colors ?? PRESETS[preset] ?? PRESETS.ocean;
  const colorVars: Record<string, string> = {};
  for (let i = 0; i < 10; i++) colorVars[`--glow-color-${i + 1}`] = list[i % list.length];

  return (
    <div
      className={cn("relative h-full w-full", className)}
      style={{ "--glow-animation-duration": `${duration}s`, borderRadius: radius, ...colorVars } as CSSProperties}
    >
      <div
        aria-hidden="true"
        className="glow-conic absolute -inset-[3px] rounded-[inherit]"
        style={{ filter: "blur(9px)", opacity: glowOpacity }}
      />
      <div className="relative h-full w-full overflow-hidden rounded-[inherit] bg-white">{children}</div>
    </div>
  );
}

export default GlowBorderCard;
