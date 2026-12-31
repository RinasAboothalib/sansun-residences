"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "@/components/Lightbox";

const PLANS = [
  { id: "east", name: "East", size: "380.76 sqm", feet: "4,098 sqft", w: 1008, h: 379 },
  { id: "center", name: "Center", size: "397.21 sqm", feet: "4,276 sqft", w: 1008, h: 407 },
  { id: "west", name: "West", size: "385.96 sqm", feet: "4,154 sqft", w: 1008, h: 402 },
  { id: "ground-east", name: "Ground East", size: "584.90 sqm", feet: "6,296 sqft, with a 263.53 sqm garden", w: 1130, h: 595 },
  { id: "ground-west", name: "Ground West", size: "597.89 sqm", feet: "6,436 sqft, with a 273.17 sqm garden", w: 1130, h: 595 },
];

export default function Plans() {
  const [plan, setPlan] = useState(PLANS[0]);
  const [zoom, setZoom] = useState(false);
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a residence">
        {PLANS.map((p) => (
          <button key={p.id} type="button" aria-pressed={p === plan} onClick={() => setPlan(p)}
            className="min-h-11 cursor-pointer border border-shell/30 px-5 text-sm transition-colors hover:border-shell aria-pressed:bg-shell aria-pressed:text-night">
            {p.name}
          </button>
        ))}
      </div>
      <div className="grid h-[46vw] max-h-[46vh] place-items-center py-6">
        <button type="button" onClick={() => setZoom(true)} aria-label={`Enlarge the ${plan.name} floor plan`} className="h-full w-full cursor-zoom-in outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold">
          <Image key={plan.id} src={`/img/plan-${plan.id}.webp`} alt={`${plan.name} residence floor plan`} width={plan.w} height={plan.h}
            loading="eager" className="max-h-full w-full object-contain transition-opacity duration-500 starting:opacity-0" />
        </button>
      </div>
      <p aria-live="polite" className="flex flex-wrap items-baseline gap-x-5">
        <span className="font-serif text-4xl md:text-5xl">{plan.size}</span>
        <span className="text-sm text-shell/75">{plan.feet}</span>
      </p>
      {zoom && <Lightbox shots={[{ src: `/img/plan-${plan.id}.webp`, alt: `${plan.name} residence floor plan`, caption: `${plan.name}, ${plan.size}` }]} index={0} onIndex={() => {}} onClose={() => setZoom(false)} />}
    </div>
  );
}
