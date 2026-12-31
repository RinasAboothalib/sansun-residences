import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import ProjectIndex from "./ProjectIndex";

export const metadata: Metadata = {
  title: "Developer — The Sansun Residences",
  description: "Katana Developments and Katana Asia, founded in 2004: four past projects across Malaysia and Cambodia.",
};

const PROJECTS = [
  { img: "dev-odom", name: "Odom", city: "Phnom Penh" },
  { img: "dev-katana2", name: "Katana II", city: "Kuala Lumpur" },
  { img: "dev-katana-res", name: "The Katana Residences", city: "Kuala Lumpur" },
  { img: "dev-landmark", name: "The Landmark", city: "Penang" },
];

const FACTS = [
  ["Founded", "2004"],
  ["Led by", "Sherman Lim"],
  ["Built in", "Malaysia, Cambodia, Thailand and Sri Lanka"],
  ["Architecture", "ATTIC Studio, Singapore"],
];

export default function Developer() {
  return (
    <main id="main-content" className="bg-night">
      <section className="px-[4vw] pt-[22vh]">
        <p className="text-[11px] tracking-[.3em] text-shell/60 uppercase">Katana Developments · Katana Asia</p>
        <h1 className="display mt-6 max-w-[16ch] text-[clamp(3rem,8vw,8.5rem)] leading-[.98]">Built by people who <span className="curve">have done it before</span></h1>
        <dl className="mt-[12vh] grid gap-x-8 gap-y-8 border-t border-shell/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] tracking-[.3em] text-shell/55 uppercase">{k}</dt>
              <dd className="display mt-3 text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="px-[4vw] py-[16vh]">
        <h2 className="mb-10 text-[12px] tracking-[.3em] text-shell/70 uppercase">Past projects</h2>
        <ProjectIndex projects={PROJECTS} />
      </section>
      <section className="px-[4vw] pb-[14vh] text-center">
        <p className="display text-[clamp(2rem,4.4vw,4.4rem)]">Now, <span className="curve">Tangalle</span></p>
        <Link href="/" className="mt-8 inline-block border-b border-shell/50 pb-1 text-sm tracking-[.18em] uppercase transition-colors hover:border-gold hover:text-gold">See The Sansun Residences</Link>
      </section>
      <Footer />
    </main>
  );
}
