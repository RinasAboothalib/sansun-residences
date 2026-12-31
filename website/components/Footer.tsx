import Link from "next/link";
import Mark from "@/components/Mark";

export default function Footer() {
  return (
    <footer className="bg-night px-[4vw] pt-[8vh] pb-8">
      <div className="grid gap-10 border-t border-shell/25 pt-10 text-sm leading-relaxed sm:grid-cols-4">
        <Link href="/" aria-label="The Sansun Residences, home"><Mark className="w-20" /></Link>
        <p>A river-mouth peninsula<br />Tangalle, Sri Lanka</p>
        <p>30 private homes<br />9 all-butler hotel suites</p>
        <p className="grid content-start gap-1"><Link href="/developer" className="hover:text-gold">Developer</Link><Link href="/contact" className="hover:text-gold">Contact</Link></p>
      </div>
      <p aria-hidden="true" className="mt-[10vh] text-center text-[22.5vw] leading-[.8] font-medium tracking-[-.06em]">SANSUN</p>
      <p className="mt-10 text-sm text-shell/70">© 2026 The Sansun Residences</p>
    </footer>
  );
}
