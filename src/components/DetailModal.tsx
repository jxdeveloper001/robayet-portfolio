"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { setScrollLocked } from "@/lib/lenis";

const CLOSE_ANIM_MS = 220;

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  closeLabel: string;
  eyebrow?: string;
  title: string;
  maxWidthClass?: string;
  media?: ReactNode;
  children: ReactNode;
}

/**
 * Shared accessible popup modal with pinned header (close button always reachable),
 * independently scrollable body (`data-lenis-prevent`), full-height mobile sheet adaptation,
 * coordinated open/close animations, background scroll lock, Escape + outside-click dismissal,
 * and focus restoration.
 */
export default function DetailModal({
  open,
  onClose,
  titleId,
  closeLabel,
  eyebrow,
  title,
  maxWidthClass = "max-w-xl",
  media,
  children,
}: DetailModalProps) {
  const [closing, setClosing] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number>(0);

  const requestClose = useCallback(() => {
    if (closing || !open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    setClosing(true);
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, CLOSE_ANIM_MS);
  }, [closing, open, onClose]);

  useEffect(() => {
    return () => {
      window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      setScrollLocked(false);
      return;
    }

    prevFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setScrollLocked(true);

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
      if (prevFocusRef.current && prevFocusRef.current.isConnected) {
        prevFocusRef.current.focus({ preventScroll: true });
      }
    };
  }, [open, requestClose]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-center justify-center bg-navy/60 p-0 backdrop-blur-sm sm:p-5 ${
        closing ? "backdrop-fade-out" : "backdrop-fade"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={requestClose}
    >
      <div
        className={`flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-2xl sm:h-auto sm:max-h-[88vh] sm:rounded-[24px] ${maxWidthClass} ${
          closing ? "dialog-pop-out" : "dialog-pop"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned modal header — close button stays reachable while long details scroll */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-navy/8 bg-white px-6 pt-5 pb-4 sm:px-8 sm:pt-7 sm:pb-5">
          <div className="min-w-0">
            {eyebrow && (
              <p className="text-[11px] font-semibold tracking-[0.2em] text-royal uppercase">{eyebrow}</p>
            )}
            <h3 id={titleId} className="mt-1.5 font-display text-xl leading-tight font-semibold text-navy sm:text-2xl">
              {title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={requestClose}
            aria-label={closeLabel}
            className="btn-press flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-200 hover:border-royal hover:bg-lightcyan/60 hover:text-royal active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body — isolated from Lenis background scroll lock */}
        <div
          data-lenis-prevent=""
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-5 pb-7 sm:px-8 sm:pb-8"
        >
          {media && <div className="dialog-media-reveal">{media}</div>}
          <div className={`dialog-text-reveal ${media ? "mt-5" : ""}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}
