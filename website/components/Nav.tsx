"use client";

import { useEffect, useState } from "react";
import Mark from "@/components/Mark";

// layout follows stayawhile.com: spaced capitals with a dropdown on the left, quiet link + solid gold button right
const LINKS = [["Amenities", "#amenities"], ["Location", "#location"]];
const RESIDENCES = [["Floor plans", "#residences"], ["Room views", "#residences"], ["Care", "#care"]];
const link = "transition-colors hover:text-gold focus-visible:text-gold";

export default function Nav() {
  // slides away while scrolling down, returns on scrolling up or at the top
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      setHidden(scrollY > 80 && scrollY > last);
      last = scrollY;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-30 bg-linear-to-b from-night/70 to-transparent transition-transform duration-500 ${hidden ? "-translate-y-full" : ""}`}>
      <div className="flex items-center justify-between gap-6 px-[4vw] py-4 text-[12px] tracking-[.18em] uppercase">
        <a href="#top" aria-label="The Sansun Residences, back to top" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }} className="absolute left-1/2 -translate-x-1/2 max-md:hidden"><Mark className="w-11" /></a>

        <details className="group relative md:hidden">
          <summary aria-label="Menu" className="flex cursor-pointer list-none flex-col gap-[7px] py-4 pr-4 [&::-webkit-details-marker]:hidden">
            <span className="block h-px w-7 bg-current" />
            <span className="block h-px w-7 bg-current" />
          </summary>
          <ul className="absolute top-full left-0 min-w-48 border border-shell/20 bg-night/95 p-2 backdrop-blur">
            {[["Residences", "#residences"], ...LINKS, ["Contact Us", "#invitation"]].map(([name, href]) => (
              <li key={name}><a href={href} onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className={`block px-4 py-3 ${link}`}>{name}</a></li>
            ))}
          </ul>
        </details>

        <nav aria-label="Menu" className="max-md:hidden">
          <ul className="flex items-center gap-10">
            <li className="group relative">
              <a href="#residences" className={`flex items-center gap-1.5 py-3 ${link}`}>Residences <span aria-hidden="true" className="text-[9px] transition-transform group-hover:rotate-180">▾</span></a>
              <ul className="invisible absolute top-full left-1/2 min-w-48 -translate-x-1/2 border border-shell/20 bg-night/95 p-2 opacity-0 backdrop-blur transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {RESIDENCES.map(([name, href]) => (
                  <li key={name}><a href={href} className={`block px-4 py-2.5 ${link}`}>{name}</a></li>
                ))}
              </ul>
            </li>
            {LINKS.map(([name, href]) => (
              <li key={name}><a href={href} className={`py-3 ${link}`}>{name}</a></li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-6">
          <a href="#invitation" className={`font-semibold max-md:hidden ${link}`}>Contact Us</a>
          <a href="#invitation" className="border border-white/40 bg-white/20 px-4 py-2 text-center font-semibold whitespace-nowrap text-white backdrop-blur-md transition-colors hover:bg-white/35">Contact Us</a>
        </div>
      </div>
    </header>
  );
}
