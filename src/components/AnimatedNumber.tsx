"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("flex items-center", className)}>
      <div className="flex items-center">
        {value
          .toString()
          .split("")
          .map((digit, index) => (
            <SingleNumberHolder key={index} value={digit} index={index} />
          ))}
      </div>
    </div>
  );
}

function SingleNumberHolder({ value, index }: { value: string; index: number }) {
  const [height, setHeight] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const notANumber = index === 0 && isNaN(Number.parseInt(value));

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (containerRef.current) setHeight(getComputedStyle(containerRef.current).height);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className="relative"
      style={{ height: height || "auto", overflowY: "hidden", overflowX: "clip" }}
      ref={containerRef}
    >
      {notANumber ? (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={value} layout="size">
          {value}
        </motion.span>
      ) : (
        <RenderStrip value={value} eleHeight={height} />
      )}
    </div>
  );
}

const zeroToNine = Array.from({ length: 10 }, (_, k) => k);

function RenderStrip({ eleHeight, value }: { eleHeight: string | null; value: string }) {
  const heightInNumber = Number.parseInt(eleHeight?.replace("px", "") || "48");
  const pos = heightInNumber;
  const negative = heightInNumber * -1;
  const [dir, setDir] = useState(0);
  const prev = useRef(value);

  useEffect(() => {
    const currentVal = parseInt(value);
    const prevVal = parseInt(prev.current);
    const diff = prevVal - currentVal;
    const computedDir = currentVal > prevVal ? pos * diff * -1 : negative * diff;
    const id = requestAnimationFrame(() => {
      setDir(computedDir);
      prev.current = value;
    });
    return () => cancelAnimationFrame(id);
  }, [value, pos, negative]);

  const currentVal = parseInt(value);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={value}
        initial={{ y: dir }}
        animate={{ y: 0 }}
        exit={{ y: 0, transition: { duration: 0.1 } }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative flex flex-col"
      >
        <motion.span layout key={`negative-${value}`} className="absolute bottom-full left-0 flex flex-col items-center">
          {zeroToNine
            .filter((val) => val < currentVal)
            .map((val, idx) => (
              <span key={`${val}_${idx}`}>{val}</span>
            ))}
        </motion.span>
        <span key={`current-${value}`}>{value}</span>
        <motion.span layout key={`positive-${value}`} className="absolute top-full left-0 flex flex-col items-center">
          {zeroToNine
            .filter((val) => val > currentVal)
            .map((val, idx) => (
              <span key={`${val}_${idx}`}>{val}</span>
            ))}
        </motion.span>
      </motion.div>
    </AnimatePresence>
  );
}

export function CountUp({
  value,
  duration = 1.6,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const obj = { v: 0 };
          gsap.to(obj, { v: value, duration, ease: "power2.out", onUpdate: () => setN(Math.round(obj.v)) });
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      <AnimatedNumber value={reducedMotion ? value : n} />
    </span>
  );
}

export { AnimatedNumber };
export default AnimatedNumber;
