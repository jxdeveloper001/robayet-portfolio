"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&";

/** V9 sample — decrypt-style kinetic text (21st.dev Decrypt Text
 *  language, built in our code): letters cycle random glyphs, then
 *  lock left-to-right into the real word. Runs once per mount (the
 *  rotating pill remounts on every word change, so each new word
 *  decrypts in). Reduced motion shows the word as-is. */
export default function DecryptWord({ word }: { word: string }) {
  const [text, setText] = useState(word);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(word);
      return;
    }
    let frame = 0;
    const total = word.length * 2 + 8;
    const id = window.setInterval(() => {
      frame += 1;
      const locked = Math.floor((frame / total) * word.length);
      let out = "";
      for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        out +=
          i < locked || ch === " " || ch === "."
            ? ch
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setText(out);
      if (frame >= total) {
        setText(word);
        window.clearInterval(id);
      }
    }, 30);
    return () => window.clearInterval(id);
  }, [word]);

  return <>{text}</>;
}
