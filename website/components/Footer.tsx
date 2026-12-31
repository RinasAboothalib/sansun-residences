import Link from "next/link";
import Mark from "@/components/Mark";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-night px-[4vw] pt-[8vh] pb-8">
      <div className="grid gap-10 border-t border-shell/25 pt-10 text-sm leading-relaxed sm:grid-cols-5">
        <Link href="/" aria-label="The Sansun Residences, home"><Mark className="w-20" /></Link>
        <p>A river-mouth peninsula<br />Tangalle, Sri Lanka</p>
        <p>30 private homes<br />9 all-butler hotel suites</p>
        <p className="grid content-start gap-1"><Link href="/residences" className="hover:text-gold">Residences</Link><Link href="/amenities" className="hover:text-gold">Amenities</Link><Link href="/gallery" className="hover:text-gold">Gallery</Link><Link href="/location" className="hover:text-gold">Location</Link><Link href="/developer" className="hover:text-gold">Developer</Link><Link href="/contact" className="hover:text-gold">Contact</Link></p>
        <div className="grid content-start gap-1">
          {SITE.address && <p>{SITE.address}</p>}
          {SITE.whatsapp && <a href={`https://wa.me/${SITE.whatsapp}`} className="hover:text-gold">WhatsApp</a>}
          {SITE.email && <a href={`mailto:${SITE.email}`} className="hover:text-gold">{SITE.email}</a>}
          {SITE.phone && <a href={`tel:${SITE.phone}`} className="hover:text-gold">{SITE.phone}</a>}
          {SITE.social.map(([n, u]) => <a key={n} href={u} rel="noopener" className="hover:text-gold">{n}</a>)}
          <Link href="/privacy" className="hover:text-gold">Privacy policy</Link>
          <Link href="/terms" className="hover:text-gold">Terms</Link>
        </div>
      </div>
      <p aria-hidden="true" className="mt-[10vh] text-center text-[22.5vw] leading-[.8] font-medium tracking-[-.06em]">SANSUN</p>
      <p className="mt-10 text-sm text-shell/70">© 2026 The Sansun Residences</p>
    </footer>
  );
}
