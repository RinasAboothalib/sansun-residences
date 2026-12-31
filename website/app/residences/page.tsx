import type { Metadata } from "next";
import Image from "next/image";
import Plans from "@/components/Plans";
import { Overview, Pricing } from "@/components/Sections";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export const metadata: Metadata = { title: "Residences — The Sansun Residences", description: "Overview, floor plans and pricing enquiries for The Sansun Residences, Tangalle." };
const ROOMS = [
  ["p11-1", "Living and dining", "Open plan, facing the ocean"],
  ["p11-0", "Bedroom", "Opens to the coast"],
  ["p08-1", "Balconies", "Planted on every floor"],
];

export default function Residences() {
  return (
    <>
      <main id="main-content" className="bg-night pt-[12vh]">
        <h1 className="sr-only">Residences, The Sansun Residences</h1>
        <Overview />

        <section id="residences" className="scroll-mt-20 px-[4vw] pt-[24vh] pb-[16vh]">
          <h2 data-rise className="display text-[clamp(2.6rem,6.4vw,6.6rem)]">
            <span className="block">Three bedrooms.</span>
            <span className="block">Room to <span className="curve">breathe</span></span>
          </h2>
          <div className="mt-[12vh] grid gap-16 md:grid-cols-[1.7fr_1fr] md:gap-0">
            <div className="md:sticky md:top-[10vh] md:grid md:h-[80vh] md:grid-cols-[1fr_8vw] md:items-center">
              <Plans />
              <div aria-hidden="true" className="relative mx-4 hidden h-px bg-shell/40 before:absolute before:-top-[3px] before:left-0 before:size-[7px] before:rounded-full before:bg-shell md:block" />
            </div>
            <ul id="rooms" className="grid gap-4 scroll-mt-24">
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

        <Pricing />

        <Footer />
      </main>
      <Motion />
    </>
  );
}
