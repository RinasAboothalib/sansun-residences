"use client";

import Lenis from "lenis";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";

/** All scroll movement, wired to data attributes so the page itself stays server-rendered. */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // inertial smooth scrolling, driven by gsap's ticker so ScrollTrigger stays in sync
      const lenis = new Lenis({ lerp: 0.08 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      const stop = () => { gsap.ticker.remove(tick); lenis.destroy(); };
      // drift: columns pass the tower at different speeds
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const d = Number(el.dataset.drift);
        gsap.fromTo(el, { y: () => innerHeight * d }, {
          y: () => -innerHeight * d, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const n = { v: 0 }, end = Number(el.dataset.count);
        gsap.to(n, {
          v: end, duration: 1.6, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(n.v)); },
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });
      // rise: lines arrive one after another as they enter
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.from(el.children, {
          y: 70, opacity: 0, stagger: 0.12, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", end: "top 45%", scrub: 0.6 },
        });
      });
      // developer projects: each picture is unveiled upward while it settles, then its caption follows
      gsap.utils.toArray<HTMLElement>("[data-project]").forEach((el, i) => {
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%" }, delay: (i % 4) * 0.12 })
          .from(el.firstElementChild, { clipPath: "inset(100% 0 0 0)", duration: 1.1, ease: "power3.out" })
          .from(el.querySelector("img"), { scale: 1.3, duration: 1.6, ease: "power3.out" }, "<")
          .from(el.querySelectorAll("h3, p"), { y: 20, opacity: 0, stagger: 0.08, duration: 0.6, ease: "power2.out" }, "-=0.7");
      });
      // the pool opens from a framed picture to the full screen
      gsap.fromTo("#pool", { clipPath: "inset(24% 14% 24% 14%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "none",
        scrollTrigger: { trigger: "#care", start: "top 60%", end: "35% top", scrub: 0.4 },
      });

      return stop;
    });
  });
  return null;
}
