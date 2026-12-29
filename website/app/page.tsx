import Image from "next/image";
import Film from "@/components/Film";
import Mark from "@/components/Mark";
import Motion from "@/components/Motion";
import Plans from "@/components/Plans";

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
      <main className="relative z-10">
        <div id="journey">
          <section className="relative flex h-svh flex-col justify-end px-[4vw] pb-[5vh]">
            <h1 className="sr-only">The Sansun Residences, Tangalle, Sri Lanka</h1>
            <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
              <p className="display text-[clamp(2.6rem,6vw,6rem)]">Where the day begins <br className="max-md:hidden" />and ends <span className="curve">at home</span></p>
              <p className="max-w-[30ch] text-sm leading-relaxed text-shell/90 md:text-base">Thirty private residences on a river-mouth peninsula in Tangalle, Sri Lanka.</p>
            </div>
          </section>

          <section className="relative h-[230vh]" aria-label="The building in figures">
            {FIGURES.map((f) => (
              <div key={f.label} data-drift={f.drift} className={`absolute w-[38vw] border-l border-shell/50 pl-5 md:w-[17vw] ${f.place}`}>
                <p className="flex items-baseline gap-2 text-[clamp(3.4rem,9vw,9rem)] leading-none font-light tracking-[-.06em] tabular-nums">
                  <span data-count={f.value}>{f.value}</span>
                  {f.unit && <span className="text-base tracking-normal">{f.unit}</span>}
                </p>
                <p className="mt-4 text-sm leading-snug">{f.label}</p>
              </div>
            ))}
          </section>

          <section className="px-[4vw] pb-[70vh]">
            <p data-rise className="display max-w-[24ch] text-[clamp(2rem,4.6vw,4.6rem)] leading-[1.08] md:ml-[14vw]">
              <span className="block">Oceanfront pool, rooftop club,</span>
              <span className="block">roof garden, gymnasium,</span>
              <span className="block">yoga pavilion, butler suites,</span>
              <span className="block">and <span className="curve">nothing else</span> next door</span>
            </p>
            <ol className="mt-[24vh] border-b border-shell/30">
              {NEARBY.map(([name, facts]) => (
                <li key={name} data-rise className="grid grid-cols-2 items-end gap-6 border-t border-shell/30 pt-10 pb-6 md:grid-cols-[1fr_1fr] md:pl-[14vw]">
                  <h2 className="text-4xl font-light tracking-tight md:text-6xl">{name}</h2>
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

        <section id="amenities" className="relative bg-night motion-safe:h-[620vh]" aria-label="Amenities">
          <div className="overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
            <div id="wheel" aria-hidden="true" className="absolute top-1/2 left-1/2 size-0 motion-reduce:hidden">
              {[...AMENITIES, ...AMENITIES].map(([img], i) => (
                <div key={i} className="absolute h-[24vmin] w-[30vmin] overflow-hidden">
                  <Image src={`/img/${img}.webp`} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
            <ul id="notes" className="motion-safe:absolute motion-safe:inset-0 motion-reduce:grid motion-reduce:gap-16 motion-reduce:py-32">
              {AMENITIES.map(([img, name, note]) => (
                <li key={img} className="grid place-content-center justify-items-center px-[12vw] text-center motion-safe:absolute motion-safe:inset-0">
                  <h2 className="display text-[clamp(2.8rem,7vw,7.5rem)]">{name}</h2>
                  <p className="mt-6 max-w-[34ch] text-balance text-base leading-relaxed text-shell/85 md:text-lg">{note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-night px-[4vw] py-[18vh]">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <h2 className="display text-[clamp(2.4rem,5.4vw,5.6rem)]">Built by people who <span className="curve">have done it before</span></h2>
            <p className="max-w-[48ch] leading-relaxed text-shell/85">Katana Developments and Katana Asia, founded in 2004 and led by Sherman Lim, with work across Malaysia, Cambodia, Thailand and Sri Lanka. Architecture by ATTIC Studio, Singapore.</p>
          </div>
          <ul className="mt-[10vh] grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PROJECTS.map(([img, name, city]) => (
              <li key={img}>
                <Image src={`/img/${img}.webp`} alt="" width={470} height={440} className="aspect-[4/5] w-full object-cover" />
                <h3 className="mt-4">{name}</h3>
                <p className="text-sm text-shell/70">{city}</p>
              </li>
            ))}
          </ul>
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
