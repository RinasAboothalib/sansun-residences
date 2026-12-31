"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox, { type Shot } from "@/components/Lightbox";

type Item = Shot & { cat: string };
const ITEMS: Item[] = [
  { src: "/img/p11-1.webp", alt: "Open-plan living and dining room facing the ocean", caption: "Living and dining", cat: "Interiors" },
  { src: "/img/p11-0.webp", alt: "Bedroom opening to the coast", caption: "Bedroom", cat: "Interiors" },
  { src: "/img/p08-1.webp", alt: "Planted balconies on every floor", caption: "Balconies", cat: "Exterior" },
  { src: "/img/p10-0.webp", alt: "Pool deck facing the ocean", caption: "Pool", cat: "Amenities" },
  { src: "/img/p09-0.webp", alt: "Fully enclosed ground-floor gymnasium", caption: "Gymnasium", cat: "Amenities" },
  { src: "/img/p09-1.webp", alt: "Covered yoga pavilion", caption: "Yoga pavilion", cat: "Amenities" },
  { src: "/img/p08-0.webp", alt: "Roof garden open to the sky", caption: "Roof garden", cat: "Amenities" },
  { src: "/img/p10-2.webp", alt: "Rooftop club function room with sunset views", caption: "Rooftop club", cat: "Amenities" },
  { src: "/img/p10-1.webp", alt: "Covered drop-off and enclosed lobby", caption: "Arrival", cat: "Exterior" },
];
const CATS = ["All", ...new Set(ITEMS.map((i) => i.cat))];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const shown = ITEMS.filter((i) => cat === "All" || i.cat === cat);
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the gallery">
        {CATS.map((c) => (
          <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}
            className="min-h-11 cursor-pointer border border-shell/30 px-5 text-sm transition-colors hover:border-shell focus-visible:outline-2 focus-visible:outline-gold aria-pressed:bg-shell aria-pressed:text-night">{c}</button>
        ))}
      </div>
      <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {shown.map((s, i) => (
          <li key={s.src} className="break-inside-avoid starting:opacity-0 transition-opacity duration-500">
            <button type="button" onClick={() => setOpen(i)} aria-label={`View ${s.caption} full screen`} className="group relative block w-full cursor-zoom-in overflow-hidden outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold">
              <Image src={s.src} alt={s.alt} width={900} height={760} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="h-auto w-full transition-transform duration-[1400ms] group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-4 text-left text-sm text-white">{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox shots={shown} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
