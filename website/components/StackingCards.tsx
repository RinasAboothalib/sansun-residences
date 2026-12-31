"use client";

// Stacking cards from Prestige UI (prestigeui.com, MIT), trimmed to the page scroll and restyled to the night palette.
import { useRef, useState, useEffect, useLayoutEffect, useCallback, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";

export interface StackingCardItem {
  label: string;
  tag?: string;
  title: string;
  description?: string;
  meta?: { label: string; value: string }[];
  image?: { src: string; alt: string };
  media?: ReactNode;
}

// Height of each card's top row: covered cards leave exactly this much showing, so the stack reads as a list.
const HEAD = 56;
// How far each covered card eases back, per card above it.
const STEP = 0.04;

/** Each card sits in a sticky slot one screen tall, so it pins and a screen of scrolling brings up the next. */
export function StackingCards({ items, top = 88, className = "" }: { items: StackingCardItem[]; top?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const count = items.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [open, setOpen] = useState<number | null>(null); // the card that is zoomed in
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);

  // Every card takes the height of the tallest so covered cards line up.
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-card]"));
    const measure = () => {
      cards.forEach((c) => (c.style.minHeight = ""));
      const tallest = Math.max(...cards.map((c) => c.offsetHeight));
      cards.forEach((c) => (c.style.minHeight = `${tallest}px`));
    };
    measure();
    const resize = new ResizeObserver(measure);
    cards.forEach((c) => c.firstElementChild && resize.observe(c.firstElementChild));
    return () => resize.disconnect();
  }, [count, reduce]);

  // Scrolls so card `index` is the one on top.
  const bring = useCallback((index: number) => {
    const root = ref.current, slot = root?.children[index] as HTMLElement | undefined;
    if (!root || !slot || reduce) return;
    scrollTo({ top: scrollY + root.getBoundingClientRect().top + index * slot.offsetHeight, behavior: "smooth" });
  }, [reduce]);

  return (
    <div ref={ref} className={`relative w-full min-w-0 ${reduce ? "flex flex-col gap-8" : ""} ${className}`}>
      {items.map((item, i) => (
        <Slot key={item.label} item={item} index={i} count={count} top={top} progress={scrollYProgress} reduce={!!reduce} onBring={bring} onOpen={setOpen} />
      ))}
      <AnimatePresence>{open !== null && <Detail key={open} item={items[open]} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}

function Slot({ item, index, count, top, progress, reduce, onBring, onOpen }: { item: StackingCardItem; index: number; count: number; top: number; progress: MotionValue<number>; reduce: boolean; onBring: (i: number) => void; onOpen: (i: number) => void }) {
  const slot = useRef<HTMLDivElement>(null);
  const last = count - 1;
  // Eases back from the moment it is pinned until the last card lands.
  const start = last > 0 ? index / last : 1;
  const scale = useTransform(progress, [start, 1], [1, 1 - (last - index) * STEP]);
  const shade = useTransform(progress, [start, 1], [0, Math.min((last - index) * 0.06, 0.18)]);
  // The photo settles from a zoom while its card rises into place.
  const { scrollYProgress: arrival } = useScroll({ target: slot, offset: ["start end", "start start"] });
  const zoom = useTransform(arrival, [0, 1], [1.3, 1]);

  if (reduce) return <Card item={item} index={index} count={count} onBring={onBring} onOpen={onOpen} />;
  return (
    <div ref={slot} className="pointer-events-none sticky top-0 h-svh" style={{ paddingTop: top + index * HEAD }}>
      <motion.div className="pointer-events-auto origin-top will-change-transform" style={{ scale }}>
        <Card item={item} index={index} count={count} onBring={onBring} onOpen={onOpen} zoom={zoom} shade={shade} />
      </motion.div>
    </div>
  );
}

function Card({ item, index, count, onBring, onOpen, zoom, shade }: { item: StackingCardItem; index: number; count: number; onBring: (i: number) => void; onOpen: (i: number) => void; zoom?: MotionValue<number>; shade?: MotionValue<number> }) {
  return (
    <article
      data-stack-card
      aria-label={`${index + 1} of ${count}: ${item.label}`}
      onClick={() => onOpen(index)}
      onKeyDown={(e) => { if (e.key === "Enter") onOpen(index); }}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) onBring(index); }}
      className="@container relative flex cursor-zoom-in flex-col overflow-clip rounded-lg bg-[#0d0d0d] text-shell shadow-[0_0_0_1px_rgba(255,255,255,0.12),inset_0_1px_0_rgba(255,255,255,0.05),0_-12px_32px_-16px_rgba(0,0,0,0.9)]"
    >
      <div className="flex flex-1 flex-col">
        <button type="button" aria-label={`Open ${item.label}`} className="flex shrink-0 items-center gap-3 border-b border-white/10 px-5 text-left outline-none" style={{ height: HEAD }}>
          <span className="w-5 text-[13px] text-shell/40 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          <span className="min-w-0 truncate text-[14px] font-medium">{item.label}</span>
          {item.tag && <span className="ml-auto shrink-0 text-[13px] text-shell/50">{item.tag}</span>}
        </button>

        <div className="grid flex-1 @3xl:grid-cols-[1fr_auto]">
          <div className="flex min-w-0 flex-col p-4 @3xl:p-8 @3xl:pr-10">
            <h3 className="font-serif text-[24px] leading-[1.1] text-balance @3xl:text-[40px]">{item.title}</h3>
            {item.description && <p className="mt-2 max-w-[46ch] text-[14px] @3xl:mt-3 @3xl:text-[15px] leading-relaxed text-pretty text-shell/65">{item.description}</p>}
            {item.meta && item.meta.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 @max-3xl:hidden @3xl:mt-auto @3xl:pt-8">
                {item.meta.map((f) => (
                  <div key={f.label} className="min-w-0">
                    <dt className="text-[12px] text-shell/45">{f.label}</dt>
                    <dd className="mt-0.5 text-[13.5px]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {(item.media || item.image) && (
            <div className="min-w-0 px-2 pb-2 @3xl:p-2">
              {/* the photo's own proportions, so none of it is cropped */}
              <div className="relative aspect-[470/440] w-full overflow-clip rounded-[5px] bg-white/5 @3xl:h-[360px] @3xl:w-auto">
                {item.media ?? (item.image && <motion.img src={item.image.src} alt={item.image.alt} loading="lazy" draggable={false} style={zoom ? { scale: zoom } : undefined} className="absolute inset-0 size-full object-cover contrast-[1.08] saturate-[1.15] brightness-[1.03]" />)}
                {/* one warm grade over four different photographs, and a shade at the foot */}
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#d4ac3f]/10 mix-blend-soft-light" />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-night/35 via-transparent to-transparent" />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* darkens a card a little more for every card that covers it */}
      {shade && <motion.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />}
    </article>
  );
}

/** The zoomed-in card: the whole photo large, with the details beside it. */
function Detail({ item, onClose }: { item: StackingCardItem; onClose: () => void }) {
  return (
    <motion.div
      role="dialog" aria-modal="true" aria-label={item.label} data-lenis-prevent
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
      onClick={onClose}
      className="fixed inset-0 z-50 grid cursor-zoom-out place-items-center overflow-y-auto overscroll-contain bg-night/85 p-4 backdrop-blur-md md:p-10"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-[1100px] cursor-default overflow-clip rounded-lg bg-[#0d0d0d] text-shell shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_40px_80px_-30px_rgba(0,0,0,0.9)] md:grid-cols-[1fr_1.25fr]"
      >
        <div className="order-2 flex flex-col p-6 md:order-1 md:p-10">
          {item.tag && <p className="text-[11px] tracking-[.3em] text-shell/55 uppercase">{item.tag}</p>}
          <h3 className="mt-3 font-serif text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.02]">{item.title}</h3>
          {item.description && <p className="mt-5 max-w-[42ch] leading-relaxed text-shell/70">{item.description}</p>}
          {item.meta && (
            <dl className="mt-auto grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 max-md:mt-8">
              {item.meta.map((f) => (
                <div key={f.label}>
                  <dt className="text-[12px] text-shell/45">{f.label}</dt>
                  <dd className="mt-1">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {item.image && (
          <div className="relative order-1 md:order-2">
            <img src={item.image.src} alt={item.image.alt} draggable={false} className="size-full max-h-[80svh] object-cover contrast-[1.08] saturate-[1.15] brightness-[1.03]" />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#d4ac3f]/10 mix-blend-soft-light" />
          </div>
        )}
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/70">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </motion.div>
    </motion.div>
  );
}

export default StackingCards;
