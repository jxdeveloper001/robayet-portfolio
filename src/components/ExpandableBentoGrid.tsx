"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { setScrollLocked } from "@/lib/lenis";

export interface BentoItem {
  id: string | number;
  title: string;
  subtitle?: string;
  description?: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export default function ExpandableBentoGrid({ items }: { items: BentoItem[] }) {
  const [active, setActive] = useState<BentoItem | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    setScrollLocked(Boolean(active));
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
    };
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] h-full w-full bg-navy/40 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 top-16 z-[10001] grid place-items-center px-4">
            <motion.button
              key={`button-${active.title}-${id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md md:right-10 lg:hidden"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X className="h-4 w-4 text-black" />
            </motion.button>
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="flex max-h-[85vh] w-full max-w-[500px] flex-col overflow-hidden rounded-3xl bg-white"
            >
              <motion.div layoutId={`image-${active.title}-${id}`}>
                <div className="flex h-36 w-full items-center justify-center bg-lightcyan md:h-48">
                  {active.icon ? (
                    <div className="scale-[2] text-royal">{active.icon}</div>
                  ) : (
                    <div className="h-full w-full bg-gray-200" />
                  )}
                </div>
              </motion.div>
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="font-display text-base font-bold text-navy md:text-lg"
                    >
                      {active.title}
                    </motion.h3>
                    <motion.p
                      layoutId={`description-${active.title}-${id}`}
                      className="text-[14px] text-balance text-slate-text"
                    >
                      {active.description}
                    </motion.p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    className="hidden shrink-0 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white lg:block"
                  >
                    Close
                  </button>
                </div>
                <div className="overflow-y-auto px-4 pt-2 pb-6">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-start gap-4 text-sm text-navy/80 lg:text-base"
                  >
                    {active.content}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
      <ul className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-3 md:grid-cols-2 lg:gap-4">
        {items.map((item) => (
          <li key={item.id}>
            <motion.div
              layoutId={`card-${item.title}-${id}`}
              onClick={() => setActive(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(item);
                }
              }}
              className="flex cursor-pointer flex-col items-center justify-between rounded-2xl border border-royal/15 bg-white p-5 transition-colors hover:bg-lightcyan/60 md:flex-row"
            >
              <div className="flex flex-row items-center justify-center gap-4">
                <motion.div layoutId={`image-${item.title}-${id}`}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-royal/10 p-1 text-royal">
                    {item.icon}
                  </div>
                </motion.div>
                <div>
                  <motion.h3
                    layoutId={`title-${item.title}-${id}`}
                    className="text-left font-display text-[17px] font-bold text-navy"
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${item.title}-${id}`}
                    className="text-left text-[13px] text-slate-text md:text-[14px]"
                  >
                    {item.subtitle}
                  </motion.p>
                </div>
              </div>
              <span className="mt-3 rounded-full bg-navy px-3.5 py-1.5 text-[11px] font-semibold text-white md:mt-0">
                View details
              </span>
            </motion.div>
          </li>
        ))}
      </ul>
    </>
  );
}
