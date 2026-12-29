import Image from "next/image";
import AmenityCarousel from "@/components/AmenityCarousel";
import Film from "@/components/Film";
import Mark from "@/components/Mark";
import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import Plans from "@/components/Plans";

// where "Request an introduction" is sent; the guide still lists contact details as unconfirmed
const INTRO_EMAIL = "";
const PILLARS = [
  ["Privacy", "Private lifts, no public lobby, no signage."],
  ["Space", "Homes of 380–598 sqm, gardens up to 273 sqm."],
  ["Unscripted care", "Butler service that anticipates, never performs."],
  ["Two horizons", "East homes face sunrise; west homes face sunset."],
];
const FIGURES = [
  { value: 30, label: "Private homes", place: "left-[4vw] top-[4%]", drift: 0.1 },
  { value: 9, label: "All-butler suites", place: "right-[4vw] top-[22%] md:right-[22vw]", drift: 0.28 },
  { value: 3, label: "Private lifts, opening into the home", place: "left-[4vw] top-[48%] md:left-[18vw]", drift: 0.22 },
  { value: 905, unit: "sqm", label: "Roof garden, open to the sky", place: "right-[2vw] top-[68%] md:right-[8vw]", drift: 0.12 },
];
const NEARBY = [
  ["water", ["The open Indian Ocean", "A tranquil mangrove river"]],
  ["nature", ["Yala National Park", "Coastal birdlife and river kayaking"]],
  ["arrival", ["Southern Expressway", "Mattala International Airport"]],
] as const;
const ROOMS = [
  ["p11-1", "Living and dining", "Open plan, facing the ocean"],
  ["p11-0", "Bedroom", "Opens to the coast"],
  ["p08-1", "Balconies", "Planted on every floor"],
];
const AMENITIES = [
  ["p10-1", "Arrival", "A covered drop-off leads into an enclosed lobby and concierge."],
  ["p10-0", "Pool", "8 × 30 metres, with a 393 sqm deck facing the beach."],
  ["p09-0", "Gymnasium", "120 sqm, fully enclosed on the ground floor."],
  ["p09-1", "Yoga pavilion", "68 sqm, covered and cooled by the ocean breeze."],
  ["p08-0", "Roof garden", "905 sqm open to the sky, for both ends of the day."],
  ["p10-2", "Rooftop club", "A 120 sqm function room with sunset views."],
];
const PROJECTS = [
  ["dev-odom", "Odom", "Phnom Penh"],
  ["dev-katana2", "Katana II", "Kuala Lumpur"],
  ["dev-katana-res", "The Katana Residences", "Kuala Lumpur"],
  ["dev-landmark", "The Landmark", "Penang"],
];

export default function Home() {
  return (
    <>
      <Film />
      <Nav />
      <main className="relative z-10">
        <div id="journey">
          <span id="top" />
          <div id="build" aria-hidden="true" className="h-[300vh] max-md:h-[220vh]" />
          <div id="beat" aria-hidden="true" className="h-[80vh]" /> {/* then the name has the screen to itself for a moment */} {/* the name stands alone while the tower goes up */}
          <section className="relative flex h-svh flex-col justify-end px-[4vw] pb-[5vh]">
            <h1 className="sr-only">The Sansun Residences, Tangalle, Sri Lanka</h1>
            <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
              <p className="display text-[clamp(2.6rem,6vw,6rem)]">Where the day begins <br className="max-md:hidden" />and ends <span className="curve">at home</span></p>
            </div>
            <a href="#vision" aria-label="Scroll to the vision" className="absolute bottom-[3vh] left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full border border-shell/50 transition-colors hover:bg-shell hover:text-night max-md:hidden">↓</a>
          </section>

          <section className="relative h-[230vh]" aria-label="The building in figures">
            {FIGURES.map((f) => (
              <div key={f.label} data-drift={f.drift} className={`absolute w-[38vw] border-l border-shell/50 pl-5 md:w-[17vw] ${f.place}`}>
                <p className="flex items-baseline gap-2 font-serif text-[clamp(3.4rem,9vw,9rem)] leading-none tracking-[-.03em] tabular-nums">
                  <span data-count={f.value}>{f.value}</span>
                  {f.unit && <span className="text-base tracking-normal">{f.unit}</span>}
                </p>
                <p className="mt-4 text-sm leading-snug">{f.label}</p>
              </div>
            ))}
          </section>

          <section id="location" className="px-[4vw] pb-[70vh]">
            <p data-rise className="display max-w-[24ch] text-[clamp(2rem,4.6vw,4.6rem)] leading-[1.08] md:ml-[14vw]">
              <span className="block">Oceanfront pool, rooftop club,</span>
              <span className="block">roof garden, gymnasium,</span>
              <span className="block">yoga pavilion, butler suites,</span>
              <span className="block">and <span className="curve">nothing else</span> next door</span>
            </p>
            <ol className="mt-[24vh] border-b border-shell/30">
              {NEARBY.map(([name, facts]) => (
                <li key={name} data-rise className="grid grid-cols-2 items-end gap-6 border-t border-shell/30 pt-10 pb-6 md:grid-cols-[1fr_1fr] md:pl-[14vw]">
                  <h2 className="font-serif text-4xl md:text-6xl">{name}</h2>
                  <p className="text-sm leading-relaxed md:text-base">{facts[0]}<br />{facts[1]}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="flex h-[170vh] items-end px-[4vw] pb-[8vh]">
            <h2 data-rise className="display text-[clamp(3rem,9.5vw,10rem)]">
              <span className="block">Thirty homes.</span>
              <span className="block">One <span className="curve">horizon</span></span>
            </h2>
          </section>
        </div>

        <section id="vision" className="bg-night/70 px-[4vw] py-[16vh]">
          <p className="text-[11px] tracking-[.3em] text-shell/60 uppercase">By introduction</p>
          <h2 data-rise className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,6.4vw,6.6rem)]">A <span className="curve">private</span> address, not a public resort</h2>
          <dl className="mt-[10vh] grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map(([name, note]) => (
              <div key={name} data-rise className="border-t border-shell/30 pt-6">
                <dt className="font-serif text-3xl">{name}</dt>
                <dd className="mt-3 max-w-[26ch] leading-relaxed text-shell/85">{note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="residences" className="px-[4vw] pt-[24vh] pb-[16vh]">
          <h2 data-rise className="display text-[clamp(2.6rem,6.4vw,6.6rem)]">
            <span className="block">Three bedrooms.</span>
            <span className="block">Room to <span className="curve">breathe</span></span>
          </h2>
          <div className="mt-[12vh] grid gap-16 md:grid-cols-[1.7fr_1fr] md:gap-0">
            <div className="md:sticky md:top-[10vh] md:grid md:h-[80vh] md:grid-cols-[1fr_8vw] md:items-center">
              <Plans />
              <div aria-hidden="true" className="relative mx-4 hidden h-px bg-shell/40 before:absolute before:-top-[3px] before:left-0 before:size-[7px] before:rounded-full before:bg-shell md:block" />
            </div>
            <ul className="grid gap-4">
              {ROOMS.map(([img, name, note]) => (
                <li key={img} className="border border-shell/25 bg-night/35 p-4">
                  <Image src={`/img/${img}.webp`} alt="" width={900} height={760} className="aspect-[5/4] w-full object-cover" />
                  <h3 className="mt-5 text-xl">{name}</h3>
                  <p className="mt-1 text-sm text-shell/75">{note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="care" className="relative h-[220vh]">
          <div className="sticky top-0 h-svh overflow-hidden">
            <div id="pool" className="absolute inset-0">
              <Image src="/img/p10-0.webp" alt="Pool deck facing the ocean" fill loading="eager" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-b from-night/45 to-night/60" />
            </div>
            <h2 className="display absolute inset-0 grid content-center px-[4vw] text-[clamp(3.2rem,11vw,12rem)]">
              <span className="md:pl-[8vw]">Care arrives</span>
              <span className="md:pl-[34vw]">without</span>
              <span className="curve pt-[.12em] md:pl-[18vw]">being asked</span>
            </h2>
          </div>
        </section>

        <AmenityCarousel items={AMENITIES} />

        <section id="developer" className="bg-night px-[4vw] py-[18vh]">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <h2 className="display text-[clamp(2.4rem,5.4vw,5.6rem)]">Built by people who <span className="curve">have done it before</span></h2>
            <p className="max-w-[48ch] leading-relaxed text-shell/85">Katana Developments and Katana Asia, founded in 2004 and led by Sherman Lim, with work across Malaysia, Cambodia, Thailand and Sri Lanka. Architecture by ATTIC Studio, Singapore.</p>
          </div>
          <ul className="mt-[10vh] grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PROJECTS.map(([img, name, city]) => (
              <li key={img} data-project className="group">
                <div className="relative overflow-hidden">
                  <Image src={`/img/${img}.webp`} alt="" width={470} height={440} className="aspect-[4/5] w-full object-cover contrast-[1.06] saturate-[1.1] transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                  {/* one warm grade over four different photographs, and a shadow to seat the caption */}
                  <div className="absolute inset-0 bg-[#d4ac3f]/10 mix-blend-soft-light" />
                  <div className="absolute inset-0 bg-linear-to-t from-night/50 via-transparent to-transparent" />
                </div>
                <h3 className="mt-4">{name}</h3>
                <p className="text-sm text-shell/70">{city}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="invitation" className="bg-night px-[4vw] pb-[10vh] text-center">
          <p className="text-[11px] tracking-[.3em] text-shell/60 uppercase">By introduction</p>
          <h2 className="display mt-6 text-[clamp(2.6rem,7vw,7rem)]">Request an <span className="curve">introduction</span></h2>
          <p className="mx-auto mt-6 max-w-[34ch] leading-relaxed text-shell/85">Viewings are private and by appointment.</p>
          <a href={INTRO_EMAIL ? `mailto:${INTRO_EMAIL}?subject=Introduction%20request` : "#invitation"} className="mt-10 inline-block rounded-full bg-shell px-8 py-3 text-night transition-colors hover:bg-gold">Request an introduction</a>
        </section>

        <footer className="bg-night px-[4vw] pt-[8vh] pb-8">
          <div className="grid gap-10 border-t border-shell/25 pt-10 text-sm leading-relaxed sm:grid-cols-3">
            <Mark className="w-20" />
            <p>A river-mouth peninsula<br />Tangalle, Sri Lanka</p>
            <p>30 private homes<br />9 all-butler hotel suites</p>
          </div>
          <p aria-hidden="true" className="mt-[10vh] text-center text-[22.5vw] leading-[.8] font-medium tracking-[-.06em]">SANSUN</p>
          <p className="mt-10 text-sm text-shell/70">© 2026 The Sansun Residences</p>
        </footer>
      </main>
      <Motion />
    </>
  );
}
