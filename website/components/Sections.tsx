import Link from "next/link";
import { SITE } from "@/lib/site";

const TBC = <span className="text-shell/50 italic">To be confirmed</span>;
const H2 = "display mt-6 max-w-[18ch] text-[clamp(2.2rem,5vw,5rem)]";
const EYEBROW = "text-[11px] tracking-[.3em] text-shell/60 uppercase";
const CTA = "inline-block border-b border-shell/50 pb-1 text-sm tracking-[.18em] uppercase transition-colors hover:border-gold hover:text-gold focus-visible:text-gold";

function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="grid border-t border-shell/25 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-shell/25 py-4 sm:pr-8">
          <dt className="text-[12px] tracking-[.16em] text-shell/55 uppercase">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Overview() {
  return (
    <section id="overview" className="scroll-mt-20 px-[4vw] py-[14vh]">
      <p className={EYEBROW}>The property</p>
      <h2 data-rise className={H2}>At a <span className="curve">glance</span></h2>
      <p className="mt-6 max-w-[56ch] leading-relaxed text-shell/85">Thirty private homes and nine all-butler hotel suites on a river-mouth peninsula in Tangalle, Sri Lanka. Homes are three-bedroom, with private lifts that open into the residence, and every home faces either sunrise or sunset.</p>
      <div className="mt-12">
        <Facts rows={[
          ["Location", "Tangalle, Sri Lanka"],
          ["Address", SITE.address || TBC],
          ["Land area", TBC],
          ["Floors", TBC],
          ["Residences", "30 private homes, 380–598 sqm"],
          ["Hotel suites", "9 all-butler suites"],
          ["Private lifts", "3, opening into the home"],
          ["Roof garden", "905 sqm"],
          ["Status", TBC],
          ["Completion", TBC],
        ]} />
      </div>
    </section>
  );
}

export function Location() {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=12&output=embed`;
  return (
    <section id="location-map" className="scroll-mt-20 px-[4vw] py-[12vh]">
      <p className={EYEBROW}>Location</p>
      <h2 data-rise className={H2}>Between river <span className="curve">and ocean</span></h2>
      <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="aspect-[4/3] overflow-hidden border border-shell/25 md:aspect-auto md:min-h-[420px]">
          <iframe title="Map of Tangalle, Sri Lanka" src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full border-0 grayscale-[.6] invert-[.92] hue-rotate-180" />
        </div>
        <div>
          <p className="text-sm leading-relaxed text-shell/70">The map shows the Tangalle area. The exact project address will be added once confirmed.</p>
          <ul className="mt-8 grid gap-6">
            {[["On the water", "The open Indian Ocean; a tranquil mangrove river"], ["Nature", "Yala National Park; coastal birdlife and river kayaking"], ["Arrival", "Southern Expressway; Mattala International Airport"]].map(([k, v]) => (
              <li key={k} className="border-t border-shell/25 pt-4"><p className="font-serif text-2xl">{k}</p><p className="mt-1 text-shell/80">{v}</p></li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-shell/60">Distances and travel times, and nearby hospitals and shopping: {TBC}</p>
        </div>
      </div>
    </section>
  );
}

const TYPES = [["East", "380.76 sqm"], ["Center", "397.21 sqm"], ["West", "385.96 sqm"], ["Ground East", "584.90 sqm, with garden"], ["Ground West", "597.89 sqm, with garden"]];
export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 px-[4vw] py-[12vh]">
      <p className={EYEBROW}>Pricing &amp; availability</p>
      <h2 data-rise className={H2}>Shared <span className="curve">by introduction</span></h2>
      <ul className="mt-12 border-b border-shell/25">
        {TYPES.map(([n, size]) => (
          <li key={n} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-shell/25 py-5 md:grid-cols-[1fr_1fr_auto]">
            <span className="font-serif text-3xl">{n}</span>
            <span className="text-sm text-shell/70 max-md:order-3 max-md:col-span-2">{size}</span>
            <span className="text-sm text-shell/60">Price on enquiry</span>
          </li>
        ))}
      </ul>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {[["Availability", "Current availability is confirmed privately on enquiry."], ["Payment plan", "Payment arrangements are shared on enquiry."], ["Reservation", "The reservation process is explained at a private viewing or on request."]].map(([k, v]) => (
          <div key={k} className="border-t border-shell/25 pt-4"><p className="font-serif text-2xl">{k}</p><p className="mt-2 text-shell/80">{v}</p></div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
        <Link href="/contact?topic=pricing#enquire" className={CTA}>Request pricing details</Link>
        <Link href="/contact?topic=viewing#enquire" className={CTA}>Request a private viewing</Link>
      </div>
    </section>
  );
}

export function Progress() {
  return (
    <section id="progress" className="scroll-mt-20 px-[4vw] py-[12vh]">
      <p className={EYEBROW}>Construction progress</p>
      <h2 data-rise className={H2}>Progress, <span className="curve">as it happens</span></h2>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {[["Status", "Current development status"], ["Milestones", "Verified development milestones"], ["Photographs", "Site photographs"]].map(([k, v]) => (
          <div key={k} className="border-t border-shell/25 pt-4"><p className="font-serif text-2xl">{k}</p><p className="mt-2 text-shell/75">{v}</p><p className="mt-3 text-sm">{TBC}</p></div>
        ))}
      </div>
      <p className="mt-10 max-w-[56ch] text-sm leading-relaxed text-shell/60">Only verified progress is published here. Updates, dates and photographs will appear as they are confirmed by the developer.</p>
    </section>
  );
}
