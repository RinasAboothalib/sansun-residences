"use client";

import { gsap, useGSAP, MOTION } from "@/lib/gsap";

/** All scroll movement, wired to data attributes so the page itself stays server-rendered. */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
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
      // the pool opens from a framed picture to the full screen
      gsap.fromTo("#pool", { clipPath: "inset(24% 14% 24% 14%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "none",
        scrollTrigger: { trigger: "#care", start: "top 60%", end: "35% top", scrub: 0.4 },
      });

      // amenities: a wheel of photographs turning round one changing description
      const wheel = document.getElementById("wheel")!;
      const photos = gsap.utils.toArray<HTMLElement>("#wheel > *");
      const notes = gsap.utils.toArray<HTMLElement>("#notes > *");
      const step = 360 / photos.length;
      const radius = () => Math.max(innerWidth * 0.44, innerHeight * 0.38);
      const place = () => photos.forEach((p, i) => gsap.set(p, {
        xPercent: -50, yPercent: -50,
        x: Math.cos((i * step * Math.PI) / 180) * radius(), y: Math.sin((i * step * Math.PI) / 180) * radius(),
      }));
      place();
      gsap.set(notes, { autoAlpha: (i: number) => (i ? 0 : 1) });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: "#amenities", start: "top top", end: "bottom bottom", scrub: 0.6, onRefresh: place },
      });
      tl.fromTo(wheel, { rotation: 0 }, { rotation: -step * notes.length, duration: notes.length }, 0);
      tl.fromTo(photos, { rotation: 0 }, { rotation: step * notes.length, duration: notes.length }, 0); // photographs stay upright
      notes.forEach((n, i) => {
        if (i) tl.fromTo(n, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.25 }, i);
        if (i < notes.length - 1) tl.to(n, { autoAlpha: 0, y: -30, duration: 0.25 }, i + 0.75);
      });
    });
  });
  return null;
}
