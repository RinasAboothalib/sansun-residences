"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Mark from "@/components/Mark";

// layout follows stayawhile.com: spaced capitals with a dropdown on the left, quiet link + solid gold button right
const LINKS = [["Amenities", "/amenities"], ["Gallery", "/gallery"], ["Location", "/location"], ["Developer", "/developer"]];
const RESIDENCES = [["Overview", "/residences#overview"], ["Floor plans", "/residences#residences"], ["Room views", "/residences#rooms"], ["Pricing", "/residences#pricing"]];
const link = "transition-colors hover:text-gold focus-visible:text-gold";

export default function Nav() {
  // slides away while scrolling down, returns on scrolling up or at the top
  const [hidden, setHidden] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  const here = path.slice(1); // the page you are on is the gold link
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      setHidden(scrollY > 80 && scrollY > last);
      last = scrollY;
    };
    addEventListener("scroll", onScroll, { passive: true });
    // the phone menu closes on Escape or a tap outside it
    const close = (e: Event) => {
      const m = menu.current;
      if (m?.open && (e instanceof KeyboardEvent ? e.key === "Escape" : !m.contains(e.target as Node))) m.removeAttribute("open");
    };
    addEventListener("keydown", close);
    addEventListener("pointerdown", close);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", close); removeEventListener("pointerdown", close); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-30 bg-linear-to-b from-night/70 to-transparent transition-transform duration-500 ${hidden ? "-translate-y-full" : ""}`}>
      <div className="flex items-center justify-between gap-6 px-[4vw] py-4 text-[12px] tracking-[.18em] uppercase ">
        <details ref={menu} className="group relative md:hidden">
          <summary aria-label="Menu" className="flex cursor-pointer list-none flex-col gap-[7px] py-4 pr-4 [&::-webkit-details-marker]:hidden">
            <span className="block h-px w-7 bg-current" />
            <span className="block h-px w-7 bg-current" />
          </summary>
          <ul className="absolute top-full left-0 min-w-48 border border-shell/20 bg-night/95 p-2 backdrop-blur">
            {[...RESIDENCES, ...LINKS, ["Contact Us", "/contact"]].map(([name, href]) => (
              <li key={name}><Link href={href} onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className={`block px-4 py-3 ${link}`}>{name}</Link></li>
            ))}
          </ul>
        </details>

        <Link href="/" aria-label="The Sansun Residences, home" onClick={(e) => { if (path === "/") { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); } }} className="max-md:hidden"><Mark className="w-11" /></Link>

        <nav aria-label="Menu" className="max-md:hidden md:mr-auto md:ml-10">
          <ul className="flex items-center gap-6 xl:gap-10">
            <li className="group relative">
              <Link href="/residences" className={`flex items-center gap-1.5 py-3 ${link} ${here === "residences" ? "text-gold" : ""}`}>Residences <span aria-hidden="true" className="text-[9px] transition-transform group-hover:rotate-180">▾</span></Link>
              <ul className="invisible absolute top-full left-1/2 min-w-48 -translate-x-1/2 border border-shell/20 bg-night/95 p-2 opacity-0 backdrop-blur transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {RESIDENCES.map(([name, href]) => (
                  <li key={name}><Link href={href} className={`block px-4 py-2.5 ${link}`}>{name}</Link></li>
                ))}
              </ul>
            </li>
            {LINKS.map(([name, href]) => (
              <li key={name}><Link href={href} aria-current={here === href.slice(1) ? "true" : undefined} className={`py-3 ${link} ${here === href.slice(1) ? "text-gold" : ""}`}>{name}</Link></li>
            ))}
          </ul>
        </nav>


        <div className="ml-auto flex items-center gap-6">
          <Link href="/contact" className="border border-white/40 bg-white/20 px-4 py-2 text-center font-semibold whitespace-nowrap text-white backdrop-blur-md transition-colors hover:bg-white/35">Contact Us</Link>
        </div>
      </div>
    </header>
  );
}
