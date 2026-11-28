"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&";

export type DecryptSeg = { text: string; cls?: string; br?: boolean };

/** V9 — section headings that decrypt in once on scroll into view
 *  (21st.dev Decrypt Text language, built in our code). Each segment
 *  keeps its own styling (the royal/cyan emphasis span); the scramble
 *  locks left-to-right across the whole heading. Punctuation and
 *  spaces lock immediately. Reduced motion: the final text, no
 *  animation. */
export default function DecryptHeading({
  segments,
  className = "",
}: {
  segments: DecryptSeg[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [frame, setFrame] = useState(-1); // -1 = not started
  const total = segments.reduce((n, s) => n + s.text.length, 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFrame(Number.MAX_SAFE_INTEGER);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const frames = total + 14;
        let f = 0;
        const id = window.setInterval(() => {
          f += 1;
          setFrame(f);
          if (f >= frames) window.clearInterval(id);
        }, 26);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [total]);

  const locked = frame < 0 ? 0 : Math.floor((Math.min(frame, total + 14) / (total + 14)) * total);
  let pos = 0;
  return (
    <h2 ref={ref} className={className}>
      {segments.map((seg, si) => {
        const chars = seg.text.split("").map((ch, ci) => {
          const i = pos + ci;
          // Before the animation starts (frame -1) the real text shows —
          // the scramble only runs while the heading is decrypting in.
          const isLocked =
            frame < 0 || frame >= Number.MAX_SAFE_INTEGER || i < locked || !/[A-Za-z0-9]/.test(ch);
          const glyph = isLocked
            ? ch
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          return <span key={ci}>{glyph}</span>;
        });
        pos += seg.text.length;
        return (
          <span key={si} className={seg.cls}>
            {chars}
            {seg.br && <br />}
          </span>
        );
      })}
    </h2>
  );
}
