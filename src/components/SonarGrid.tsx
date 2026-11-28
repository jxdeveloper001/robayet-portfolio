"use client";

import { useEffect, useRef } from "react";

/** V9 — Sonar Grid (21st.dev Sonar Grid language, built in our code):
 *  a quiet dot grid; moving the pointer (or tapping) sends expanding
 *  sonar rings out, and the dots a ring passes light up cyan. Used as
 *  the Contact section's background, low-key so the form stays the
 *  focus. Pauses off-viewport and when the tab is hidden; reduced
 *  motion renders one static grid and never loops. */
export default function SonarGrid({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const GAP = 30;
    const MAX_R = 320;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let inView = true;
    let lastEmit = 0;
    type Ring = { x: number; y: number; r: number };
    let rings: Ring[] = [];
    let dots: { x: number; y: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let x = GAP / 2; x < w; x += GAP) {
        for (let y = GAP / 2; y < h; y += GAP) {
          dots.push({ x, y });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      rings = rings.filter((r) => r.r < MAX_R);
      for (const r of rings) {
        r.r += 2.2;
        const alpha = Math.max(0, 0.5 * (1 - r.r / MAX_R));
        ctx.strokeStyle = `rgba(22, 188, 235, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (const d of dots) {
        let glow = 0;
        for (const r of rings) {
          const dist = Math.hypot(d.x - r.x, d.y - r.y);
          if (Math.abs(dist - r.r) < 12) glow = Math.max(glow, 1 - Math.abs(dist - r.r) / 12);
        }
        const a = 0.14 + glow * 0.6;
        ctx.fillStyle = glow > 0.1 ? `rgba(22, 188, 235, ${a})` : `rgba(7, 59, 189, ${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, glow > 0.1 ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      draw();
      if (!reduced && inView && !document.hidden) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const start = () => {
      if (running) return;
      if (reduced) {
        draw();
        return;
      }
      if (!inView || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const emit = (x: number, y: number) => {
      rings.push({ x, y, r: 8 });
      if (rings.length > 6) rings.shift();
      start();
    };
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastEmit < 140) return;
      lastEmit = now;
      const rect = canvas.getBoundingClientRect();
      emit(e.clientX - rect.left, e.clientY - rect.top);
    };
    const onDown = (e: PointerEvent) => {
      lastEmit = performance.now();
      const rect = canvas.getBoundingClientRect();
      emit(e.clientX - rect.left, e.clientY - rect.top);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) start();
        else stop();
      },
      { threshold: 0 },
    );
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    ro.observe(canvas);
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerdown", onDown);
    document.addEventListener("visibilitychange", start);
    resize();
    start();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
