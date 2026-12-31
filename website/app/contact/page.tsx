import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact — The Sansun Residences",
  description: "Request a private introduction to The Sansun Residences, Tangalle, Sri Lanka.",
};

// where "Request an introduction" is sent; the guide still lists contact details as unconfirmed
const INTRO_EMAIL = "";

export default function Contact() {
  return (
    <main id="main-content" className="bg-night">
      <section className="min-h-svh px-[4vw] pt-[22vh] pb-[10vh] text-center">
        <p className="text-[11px] tracking-[.3em] text-shell/60 uppercase">By introduction</p>
        <h1 className="display mt-6 text-[clamp(2.6rem,7vw,7rem)]">Request an <span className="curve">introduction</span></h1>
        <p className="mx-auto mt-6 max-w-[34ch] leading-relaxed text-shell/85">Viewings are private and by appointment.</p>
        {INTRO_EMAIL ? (
          <a href={`mailto:${INTRO_EMAIL}?subject=Introduction%20request`} className="mt-10 inline-block rounded-full bg-shell px-8 py-3 text-night transition-colors hover:bg-gold">Write to us</a>
        ) : (
          <p className="mx-auto mt-10 max-w-[34ch] text-sm leading-relaxed text-shell/60">Contact details will be published here shortly.</p>
        )}
        <div className="mx-auto mt-[12vh] grid max-w-3xl gap-8 border-t border-shell/25 pt-10 text-left text-sm leading-relaxed sm:grid-cols-2">
          <p>A river-mouth peninsula<br />Tangalle, Sri Lanka</p>
          <p>30 private homes<br />9 all-butler hotel suites</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
