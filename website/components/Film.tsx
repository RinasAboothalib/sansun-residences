"use client";

import { useRef } from "react";
import { preload } from "react-dom";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";
import roofline from "@/lib/roofline.json";

const BUILD = 96; // the tower going up, from the construction reel
const FILM = 96; // then the camera goes in, from the original film
const FRAMES = BUILD + FILM;
const FOCUS = 0.42; // the tower and the room both sit a little left of centre
const src = (i: number) => `/frames/${i < BUILD ? "c" : "f"}${String(i < BUILD ? i : i - BUILD).padStart(3, "0")}.webp`;

/** Fixed background: the film is scrubbed by #journey, with the wordmark standing behind the tower. */
export default function Film() {
  preload(src(0), { as: "image", fetchPriority: "high" });
  const root = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const word = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const bg = back.current!, fg = front.current!, text = word.current!, sub = text.querySelector<HTMLElement>("[data-sub]")!;
    const b = bg.getContext("2d")!, f = fg.getContext("2d")!;
    const state = { frame: 0 };
    const images: HTMLImageElement[] = [];
    let w = 0, h = 0, ratio = 1, named = false;
    let intro: gsap.core.Tween | undefined;
    const mask = new Image(); mask.onload = () => draw(); mask.src = "/lead-mask.png";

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
      const sf = state.frame - BUILD; // frames into the original film; negative while the tower is still going up
      // the construction reel carries its own day and night; it eases into the dusk look the film opens on
      const rb = (a: number, z: number) => gsap.utils.clamp(0, 1, (state.frame - a) / (z - a));
      const dusk = state.frame < BUILD ? rb(80, 95) : 1 - gsap.utils.clamp(0, 1, (sf - 52) / 20);
      if (dusk > 0) {
        const g = b.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#7f93a8"); g.addColorStop(0.42, "#f0c39a"); g.addColorStop(1, "#5a4636");
        b.globalCompositeOperation = "multiply"; b.globalAlpha = dusk; b.fillStyle = g;
        b.fillRect(0, 0, w, h);
        b.globalCompositeOperation = "source-over"; b.globalAlpha = 1;
      }

      // darker while small text crosses the bright facade, clear again once inside
      const ramp = (from: number, to: number) => gsap.utils.clamp(0, 1, (sf - from) / (to - from));
      b.globalAlpha = 0.46 * ramp(4, 24) * (1 - ramp(74, 88));
      b.fillStyle = "#1c1916"; b.fillRect(0, 0, w, h);
      b.globalAlpha = 1;

      // everything below the skyline is painted again in front of the wordmark
      // the skyline is only traced for the original film, so the name only exists once the tower is finished
      const n0 = i - BUILD, inFront = n0 >= 0 && n0 < roofline.length - 1, mr = mix;
      f.clearRect(0, 0, w, h);
      // before the build starts the name fills the empty sky, then fades as the first frames play
      const fade = i < BUILD ? 1 - gsap.utils.clamp(0, 1, state.frame / 14) : 0;
      text.style.opacity = inFront ? "1" : String(fade);
      sub.style.opacity = i < BUILD ? "0" : "1"; // RESIDENCES stays hidden behind the trees until the tower is built
      if (fade) { // a phone is tall and narrow: the name fits the width, centred, and its foot is just behind the near palms
        const tallScreen = w < h;
        text.style.scale = tallScreen ? "1.2" : "1.9";
        text.style.translate = `${tallScreen ? 0 : -0.116 * w / ratio}px ${(h / ratio) * ((tallScreen ? 0.625 : 0.64) - state.frame * 0.04)}px`;
      } // on the building plot, behind the palms, lifting as the page scrolls
      if (inFront !== named && intro) { named = inFront; if (inFront) intro.restart(); } // rises from behind the sea each time the finished tower appears
      if (!inFront) {
        if (i < BUILD) { // the palms in front of the plot are painted over the foot of the name
          if (mask.complete) { // mask = every palm and everything below the horizon except the open ground the name stands on
            f.drawImage(mask, x, y, iw, ih);
            f.globalCompositeOperation = "source-in"; f.drawImage(bg, 0, 0); f.globalCompositeOperation = "source-over";
          }
        }
        return;
      }
      const line = roofline[n0], next = roofline[n0 + 1];
      const at = (n: number) => y + (line[n] + (next[n] - line[n]) * mr) * ih;
      f.save();
      f.beginPath(); f.moveTo(x, h);
      line.forEach((_, n) => f.lineTo(x + (n / (line.length - 1)) * iw, at(n)));
      f.lineTo(x + iw, h); f.closePath(); f.clip();
      f.drawImage(bg, 0, 0);
      f.restore();
      const mid = Math.round(line.length * 0.4);
      // the name sits on the horizon to the right of the tower: 0.343 screen widths from its centre, 0.252 screen heights below the roof
      const em = parseFloat(text.style.fontSize) || 0;
      // on a phone there is no sky beside the tower, so the name stands over it, half behind the roof
      const tall = w < h;
      const cx = (x + iw * FOCUS) / ratio + (tall ? 0 : (w / ratio) * 0.343), cy = at(mid) / ratio + (tall ? -0.18 * em : (h / ratio) * 0.252);
      text.style.scale = String(1 + (tall ? 0.15 : 0.45) * gsap.utils.clamp(0, 1, sf / 30)); // zooms in as the page scrolls
      text.style.translate = `${cx - w / ratio / 2}px ${cy - 0.036 * em - Math.max(0, sf) * h / ratio * 0.012}px`;
    }

    function size() {
      ratio = Math.min(devicePixelRatio, 2);
      w = bg.width = fg.width = bg.clientWidth * ratio;
      h = bg.height = fg.height = bg.clientHeight * ratio;
      text.style.fontSize = `${(w / ratio) * (w < h ? 0.17 : 0.075)}px`; // starts small on the horizon, then grows while scrolling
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
      // a coarse film first, then the frames in between (phones skip every other frame to halve the download)
      for (const step of innerWidth < 768 ? [8, 4, 2] : [8, 4, 2, 1]) for (let i = step; i < FRAMES; i += step) if (!images[i]) load(i);
      // the tower goes up while the empty #build stretch scrolls; the camera goes in over the content that follows
      ScrollTrigger.create({
        trigger: "#journey", start: "top top", end: "bottom bottom",
        onUpdate: () => {
          const journey = document.getElementById("journey")!, y = scrollY - journey.offsetTop, build = document.getElementById("build")!.offsetHeight, total = journey.offsetHeight - innerHeight;
          const beat = document.getElementById("beat")!.offsetHeight; // the film holds on the finished tower while the name rises, before anything else arrives
          const target = y <= build ? (y / build) * BUILD : BUILD + (Math.max(0, y - build - beat) / (total - build - beat)) * (FRAMES - 1 - BUILD);
          gsap.to(state, { frame: gsap.utils.clamp(0, FRAMES - 1, target), duration: 0.8, ease: "power2.out", overwrite: true, onUpdate: draw });
        },
      });
      // the name grows out from behind the forest and the sea (the foreground canvas hides whatever is below the horizon)
      intro = gsap.from(text.firstElementChild, { yPercent: 140, scale: 0.6, opacity: 0, transformOrigin: "50% 100%", duration: 2.4, ease: "power3.out", paused: true }); // starts below the horizon, where the sea hides it
      if (state.frame < 1) intro.play(); // on load the name rises from behind the trees the same way
    });
    // the finished room falls out of focus behind the vision text
    gsap.fromTo("#veil", { opacity: 0 }, {
      opacity: 1, ease: "none",
      scrollTrigger: { trigger: document.getElementById("vision"), start: "top bottom", end: "top 30%", scrub: true },
    });
    return () => watch.disconnect();
  }, { scope: root });

  return (
    <div ref={root} className="fixed inset-x-0 top-0 h-lvh overflow-hidden" aria-hidden="true">
      <canvas ref={back} className="absolute inset-0 size-full bg-cover bg-[42%_0%]" style={{ backgroundImage: `url(${src(0)})` }} />
      {/* the line box is one cap-height tall, so the tower covers a fixed share of the letters */}
      <p ref={word} className="absolute inset-x-0 top-0 text-center text-[20vw] leading-[.72] font-serif font-normal tracking-[.24em] text-white opacity-0 transition-opacity duration-700 [text-shadow:0_2px_36px_rgba(20,30,50,.35)]">
        <span className="block -translate-y-[45%] pr-[.24em]"><span className="relative inline-block">SANSUN<span data-sub className="absolute top-full right-0 transition-opacity duration-700 max-sm:hidden mt-[.2em] -mr-[.8em] text-[.2em] leading-none font-sans font-medium tracking-[.8em] whitespace-nowrap">RESIDENCES</span></span></span>
      </p>
      <canvas ref={front} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-55% to-night/80" />
      <div id="veil" className="absolute inset-0 bg-cover bg-center opacity-0" style={{ backgroundImage: "linear-gradient(#1c1916b8,#1c1916b8),url(/img/room-blur.webp)" }} />
    </div>
  );
}
