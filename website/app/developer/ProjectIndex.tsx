"use client";

import Image from "next/image";
import { useState } from "react";

type Project = { img: string; name: string; city: string };

/** A large index of names; the photo beside it follows the name you point at or focus. */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
      <ol className="border-t border-shell/25">
        {projects.map((p, i) => (
          <li key={p.img} className="border-b border-shell/25" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <button type="button" aria-pressed={on === i} onClick={() => setOn(i)} className="group flex w-full items-baseline gap-6 py-7 text-left md:py-9">
              <span className="w-8 text-sm text-shell/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className={`display text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.05] transition-colors duration-500 ${on === i ? "text-shell" : "text-shell/45 group-hover:text-shell/75"}`}>{p.name}</span>
              <span className="ml-auto text-sm text-shell/60 max-sm:hidden">{p.city}</span>
            </button>
            {/* on a phone the photo sits under its own name */}
            <div className={`overflow-hidden transition-[max-height] duration-700 md:hidden ${on === i ? "max-h-[720px]" : "max-h-0"}`}>
              <Image src={`/img/${p.img}.webp`} alt={`${p.name}, ${p.city}`} width={1172} height={1672} className="mb-6 h-auto w-full" />
              <p className="mb-6 text-sm text-shell/60">{p.city}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="relative hidden aspect-[1172/1672] self-start overflow-hidden md:sticky md:top-[16vh] md:block" aria-hidden="true">
        {projects.map((p, i) => (
          <Image key={p.img} src={`/img/${p.img}.webp`} alt="" fill sizes="40vw" className={`object-cover transition-[opacity,transform] duration-700 ease-out ${on === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-[#d4ac3f]/10 mix-blend-soft-light" />
        <p className="absolute bottom-4 left-4 text-sm text-white drop-shadow">{projects[on].name}, {projects[on].city}</p>
      </div>
    </div>
  );
}
