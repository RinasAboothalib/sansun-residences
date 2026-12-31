"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Mark from "@/components/Mark";

// layout follows stayawhile.com: spaced capitals with a dropdown on the left, quiet link + solid gold button right
const LINKS = [["Amenities", "/#amenities"], ["Gallery", "/#gallery"], ["Location", "/#location-map"], ["Developer", "/developer"]];
const RESIDENCES = [["Overview", "/#overview"], ["Floor plans", "/#residences"], ["Room views", "/#rooms"], ["Care", "/#care"], ["Pricing", "/#pricing"]];
const link = "transition-colors hover:text-gold focus-visible:text-gold";
const IDS = ["overview", "residences", "care", "pricing", "amenities", "gallery", "location-map", "progress"];
const GROUP = ["overview", "residences", "care", "pricing"]; // highlights the Residences menu

export default function Nav() {
  // slides away while scrolling down, returns on scrolling up or at the top
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(""); // the section on screen, shown in gold
  const menu = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  const here = path === "/developer" ? "developer" : path === "/contact" ? "contact" : active; // on the other pages the page itself is the current link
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
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-45% 0px -50% 0px" });
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", close); removeEventListener("pointerdown", close); io.disconnect(); };
  }, [path]); // observed again whenever the page changes

  return (
    <header className={`fixed inset-x-0 top-0 z-30 bg-linear-to-b from-night/70 to-transparent transition-transform duration-500 ${hidden ? "-translate-y-full" : ""}`}>
      <div className="flex items-center justify-between gap-6 px-[4vw] py-4 text-[12px] tracking-[.18em] uppercase">
        <Link href="/" aria-label="The Sansun Residences, home" onClick={(e) => { if (path === "/") { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); } }} className="absolute left-1/2 -translate-x-1/2 max-2xl:hidden"><Mark className="w-11" /></Link>
        <Link href="/" aria-label="The Sansun Residences, home" onClick={(e) => { if (path === "/") { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); } }} className="max-md:hidden 2xl:hidden"><Mark className="w-11" /></Link>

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

        <nav aria-label="Menu" className="max-md:hidden">
          <ul className="flex items-center gap-6 xl:gap-10">
            <li className="group relative">
              <Link href="/#residences" className={`flex items-center gap-1.5 py-3 ${link} ${GROUP.includes(here) ? "text-gold" : ""}`}>Residences <span aria-hidden="true" className="text-[9px] transition-transform group-hover:rotate-180">▾</span></Link>
              <ul className="invisible absolute top-full left-1/2 min-w-48 -translate-x-1/2 border border-shell/20 bg-night/95 p-2 opacity-0 backdrop-blur transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {RESIDENCES.map(([name, href]) => (
                  <li key={name}><Link href={href} className={`block px-4 py-2.5 ${link}`}>{name}</Link></li>
                ))}
              </ul>
            </li>
            {LINKS.map(([name, href]) => (
              <li key={name}><Link href={href} aria-current={here === href.replace(/^\/#?/, "") ? "true" : undefined} className={`py-3 ${link} ${here === href.replace(/^\/#?/, "") ? "text-gold" : ""}`}>{name}</Link></li>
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
