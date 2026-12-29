"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";

type Item = readonly string[]; // [image, name, note]

/** Pinned section: scrolling steps through the amenities, one photograph and one line at a time. */
export default function AmenityCarousel({ items }: { items: readonly Item[] }) {
  const n = items.length;
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const st = ScrollTrigger.create({
        trigger: root.current, start: "top top", end: "bottom bottom",
        onUpdate: (s) => setActive(Math.min(n - 1, Math.floor(s.progress * n))),
      });
      return () => st.kill();
    });
  }, { scope: root });

  return (
    <section ref={root} id="amenities" aria-label="Amenities" className="bg-night motion-safe:h-[500vh]">
      <div className="grid items-center gap-10 px-[4vw] py-[12vh] md:grid-cols-[1fr_1fr] motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:py-0">
        <button onClick={() => setActive((a) => (a + 1) % n)} aria-label="Next amenity"
          className="relative mx-auto aspect-[4/5] w-full max-w-md cursor-default overflow-hidden motion-reduce:cursor-pointer">
          {items.map(([img], i) => (
            <Image key={img} src={`/img/${img}.webp`} alt="" fill sizes="(min-width:768px) 30vw, 90vw"
              className={`object-cover transition-all duration-1000 ease-out ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
          ))}
        </button>
        <div>
          <p className="text-sm tracking-widest text-shell/60">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
          <div key={active} className="mt-6 animate-[note_.6s_ease-out]" aria-live="polite">
            <h2 className="display text-[clamp(2.8rem,6vw,6rem)]">{items[active][1]}</h2>
            <p className="mt-6 max-w-[34ch] text-balance text-base leading-relaxed text-shell/85 md:text-lg">{items[active][2]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
