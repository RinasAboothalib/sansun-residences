"use client";

import { useRef } from "react";
import { preload } from "react-dom";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import roofline from "@/lib/roofline.json";

const FRAMES = 96;
const FOCUS = 0.42; // the tower and the room both sit a little left of centre
const src = (i: number) => `/frames/f${String(i).padStart(3, "0")}.webp`;

/** Fixed background: the film is scrubbed by #journey, with the wordmark standing behind the tower. */
export default function Film() {
  preload(src(0), { as: "image", fetchPriority: "high" });
  const root = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const word = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const bg = back.current!, fg = front.current!, text = word.current!;
    const b = bg.getContext("2d")!, f = fg.getContext("2d")!;
    const state = { frame: 0 };
    const images: HTMLImageElement[] = [];
    let w = 0, h = 0, ratio = 1;

    const ready = (i: number) => images[i]?.complete && images[i].naturalWidth > 0;

    function draw() {
      // until every frame has arrived, show the nearest one that has
      let i = Math.min(FRAMES - 1, Math.floor(state.frame)), mix = state.frame - i;
      if (!ready(i)) {
        const near = images.findLastIndex((_, n) => n <= i && ready(n));
        if (near < 0) return;
        i = near; mix = 0;
      }
      const img = images[i], k = Math.max(w / img.width, h / img.height);
      const iw = img.width * k, ih = img.height * k, x = (w - iw) * FOCUS, y = 0; // keep the sky
      b.globalAlpha = 1;
      b.drawImage(img, x, y, iw, ih);
      if (mix > 0.01 && ready(i + 1)) { b.globalAlpha = mix; b.drawImage(images[i + 1], x, y, iw, ih); }
      b.globalAlpha = 1;

      // dusk grade outside, lifting as the camera enters the room
      const dusk = 1 - gsap.utils.clamp(0, 1, (state.frame - 52) / 20);
      if (dusk > 0) {
        const g = b.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#7f93a8"); g.addColorStop(0.42, "#f0c39a"); g.addColorStop(1, "#5a4636");
        b.globalCompositeOperation = "multiply"; b.globalAlpha = dusk; b.fillStyle = g;
        b.fillRect(0, 0, w, h);
        b.globalCompositeOperation = "source-over"; b.globalAlpha = 1;
      }

      // darker while small text crosses the bright facade, clear again once inside
      const ramp = (from: number, to: number) => gsap.utils.clamp(0, 1, (state.frame - from) / (to - from));
      b.globalAlpha = 0.46 * ramp(4, 24) * (1 - ramp(74, 88));
      b.fillStyle = "#1c1916"; b.fillRect(0, 0, w, h);
      b.globalAlpha = 1;

      // everything below the skyline is painted again in front of the wordmark
      const inFront = i < roofline.length - 1;
      f.clearRect(0, 0, w, h);
      text.style.visibility = inFront ? "visible" : "hidden";
      if (!inFront) return;
      const line = roofline[i], next = roofline[i + 1];
      const at = (n: number) => y + (line[n] + (next[n] - line[n]) * mix) * ih;
      f.save();
      f.beginPath(); f.moveTo(x, h);
      line.forEach((_, n) => f.lineTo(x + (n / (line.length - 1)) * iw, at(n)));
      f.lineTo(x + iw, h); f.closePath(); f.clip();
      f.drawImage(bg, 0, 0);
      f.restore();
      const mid = Math.round(line.length * 0.4);
      text.style.translate = `0 ${at(mid) / ratio - state.frame * h / ratio * 0.012}px`;
    }

    function size() {
      ratio = Math.min(devicePixelRatio, 2);
      w = bg.width = fg.width = bg.clientWidth * ratio;
      h = bg.height = fg.height = bg.clientHeight * ratio;
      // as wide as the screen allows, but never taller than the sky above the roof (720 = film height)
      const cssW = w / ratio, cssH = h / ratio, film = Math.max(cssW / (1280 / 720), cssH);
      const roof = roofline[0][Math.round(roofline[0].length * 0.4)] * film;
      text.style.fontSize = `${Math.min(cssW * 0.225, (roof * 0.9) / (0.72 * 0.7))}px`;
      draw();
    }

    const load = (i: number) => {
      const img = new Image();
      img.onload = () => { if (Math.abs(i - state.frame) < 8) draw(); };
      img.src = src(i);
      images[i] = img;
    };
    load(0);
    size();
    const watch = new ResizeObserver(size);
    watch.observe(bg);

    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // a coarse film first, then the frames in between
      for (const step of [8, 4, 2, 1]) for (let i = step; i < FRAMES; i += step) if (!images[i]) load(i);
      gsap.to(state, {
        frame: FRAMES - 1, ease: "none", onUpdate: draw,
        scrollTrigger: { trigger: document.getElementById("journey"), start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      gsap.from(text.firstElementChild, { yPercent: 60, opacity: 0, duration: 1.8, ease: "power3.out", delay: 0.2 });
    });
    // the finished room falls out of focus behind the floor plans
    gsap.fromTo("#veil", { opacity: 0 }, {
      opacity: 1, ease: "none",
      scrollTrigger: { trigger: document.getElementById("residences"), start: "top bottom", end: "top 30%", scrub: true },
    });
    return () => watch.disconnect();
  }, { scope: root });

  return (
    <div ref={root} className="fixed inset-x-0 top-0 h-lvh overflow-hidden" aria-hidden="true">
      <canvas ref={back} className="absolute inset-0 size-full bg-cover bg-[42%_0%]" style={{ backgroundImage: `url(${src(0)})` }} />
      {/* the line box is one cap-height tall, so the tower covers a fixed share of the letters */}
      <p ref={word} className="absolute inset-x-0 top-0 text-center text-[20vw] leading-[.72] font-medium tracking-[-.06em] text-shell invisible">
        <span className="block -translate-y-[70%] pr-[.06em]">SANSUN</span>
      </p>
      <canvas ref={front} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-55% to-night/80" />
      <div id="veil" className="absolute inset-0 bg-cover bg-center opacity-0" style={{ backgroundImage: "linear-gradient(#1c1916b8,#1c1916b8),url(/img/room-blur.webp)" }} />
    </div>
  );
}
