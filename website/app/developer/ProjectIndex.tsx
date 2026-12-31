"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

type Project = { img: string; name: string; city: string };

/** Four tall photographs side by side, stepped up and down; on a phone they slide sideways and snap. A click opens the details. */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open]);

  const p = open === null ? null : projects[open];
  return (
    <MotionConfig reducedMotion="user">
      <ol className="-mx-[4vw] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[4vw] pb-6 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
        {projects.map((c, i) => (
          <motion.li key={c.img}
            initial={{ opacity: 0, y: 80, clipPath: "inset(12% 0% 0% 0%)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, delay: (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className={`group w-[74vw] shrink-0 snap-center sm:w-[46vw] md:w-auto ${i % 2 ? "md:mt-[12vh]" : ""}`}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`${c.name}, ${c.city}: view details`} className="relative block aspect-[1172/1672] w-full cursor-pointer overflow-hidden text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold">
              <Image src={`/img/${c.img}.webp`} alt="" fill sizes="(min-width:768px) 24vw, 74vw" className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105 starting:scale-110" />
              <span className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent" />
              {/* a fine frame draws in on hover */}
              <span aria-hidden="true" className="absolute inset-3 border border-white/0 transition-[border-color,inset] duration-700 group-hover:inset-4 group-hover:border-white/60 group-focus-visible:border-white/60" />
              <span className="absolute top-5 left-5 text-sm text-white/80 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="absolute inset-x-0 bottom-0 block p-5">
                <span>
                  <span className="display block text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.05] text-white">{c.name}</span>
                  <span className="mt-1 block text-sm text-white/75">{c.city}</span>
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </ol>

      <AnimatePresence>
        {p && (
          <motion.div
            role="dialog" aria-modal="true" aria-label={p.name}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 grid cursor-zoom-out place-items-center overflow-y-auto overscroll-contain bg-night/85 p-4 backdrop-blur-md md:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-[980px] cursor-default overflow-clip rounded-lg bg-[#0d0d0d] text-shell shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_40px_80px_-30px_rgba(0,0,0,0.9)] md:grid-cols-[1fr_1.1fr]"
            >
              <div className="order-2 flex flex-col p-6 md:order-1 md:p-10">
                <div className="flex items-center gap-4 text-[11px] tracking-[.3em] text-shell/60 uppercase">
                  <span className="tabular-nums">{String(open! + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-10 bg-gold" />
                  <span>{p.city}</span>
                </div>
                <h3 className="display mt-6 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02]">
                  {p.name.split(" ").slice(0, -1).join(" ")} <span className="curve">{p.name.split(" ").at(-1)}</span>
                </h3>
                <p className="display mt-6 border-l border-gold pl-5 text-[clamp(1.2rem,1.7vw,1.5rem)] leading-snug text-shell/80">Delivered by Katana Developments in {p.city}.</p>
                <dl className="mt-8 grid grid-cols-2 gap-px bg-white/12 text-sm">
                  {[["City", p.city], ["Developer", "Katana"], ["Developer since", "2004"], ["Led by", "Sherman Lim"]].map(([k, v]) => (
                    <div key={k} className="bg-[#0d0d0d] p-4">
                      <dt className="text-[11px] tracking-[.2em] text-shell/45 uppercase">{k}</dt>
                      <dd className="mt-1.5">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <Link href="/contact" className="border-b border-shell/50 pb-1 text-[12px] tracking-[.18em] uppercase transition-colors hover:border-gold hover:text-gold">Request an introduction</Link>
                  <div className="flex gap-2">
                    {[[-1, "Previous project", "M19 12H5M11 6l-6 6 6 6"], [1, "Next project", "M5 12h14M13 6l6 6-6 6"]].map(([d, label, path]) => (
                      <button key={label as string} type="button" aria-label={label as string} onClick={() => setOpen((open! + (d as number) + projects.length) % projects.length)} className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/25 transition-colors hover:border-white/60 hover:bg-white/10">
                        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path as string} /></svg>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative order-1 aspect-[1172/1672] max-h-[82svh] w-full md:order-2 md:aspect-auto md:max-h-none md:min-h-[560px]">
                <Image src={`/img/${p.img}.webp`} alt={`${p.name}, ${p.city}`} fill sizes="(min-width:768px) 500px, 92vw" className="object-cover" />
              </div>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/75">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

