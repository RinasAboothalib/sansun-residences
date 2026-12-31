"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Shot = { src: string; alt: string; caption?: string };

/** Full-screen viewer: arrows/keys to move, click the picture to zoom, Escape to close. */
export default function Lightbox({ shots, index, onIndex, onClose }: { shots: Shot[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const close = useRef<HTMLButtonElement>(null);
  const many = shots.length > 1;
  const go = (d: number) => { setZoom(false); onIndex((index + d + shots.length) % shots.length); };

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; prev?.focus(); };
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowLeft") go(-1);
      if (many && e.key === "ArrowRight") go(1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  const s = shots[index];
  const btn = "grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-gold";
  return (
    <div role="dialog" aria-modal="true" aria-label={s.caption ?? s.alt} className="fixed inset-0 z-50 flex flex-col bg-black/95 starting:opacity-0 transition-opacity duration-300">
      <div className="flex items-center justify-between gap-4 px-[4vw] py-4 text-sm text-white/80">
        <p aria-live="polite">{many ? `${index + 1} / ${shots.length}` : ""} {s.caption}</p>
        <button ref={close} type="button" onClick={onClose} aria-label="Close" className={btn}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div className="relative mb-4 min-h-0 flex-1 overflow-hidden">
        <button type="button" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); setZoom(!zoom); }}
          aria-label={zoom ? "Zoom out" : "Zoom in"} className={`absolute inset-0 ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}>
          <Image key={s.src} src={s.src} alt={s.alt} fill sizes="100vw" style={{ transformOrigin: origin }}
            className={`object-contain transition-transform duration-500 starting:opacity-0 ${zoom ? "scale-[2.2]" : "scale-100"}`} />
        </button>
        {many && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${btn} absolute top-1/2 left-3 -translate-y-1/2`}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${btn} absolute top-1/2 right-3 -translate-y-1/2`}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
