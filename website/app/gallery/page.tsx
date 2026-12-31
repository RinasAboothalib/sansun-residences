import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export const metadata: Metadata = { title: "Gallery — The Sansun Residences", description: "Interiors, exterior architecture and facilities at The Sansun Residences." };

export default function GalleryPage() {
  return (
    <>
      <main id="main-content" className="bg-night pt-[12vh]">
        <h1 className="sr-only">Gallery, The Sansun Residences</h1>
        <section className="px-[4vw] py-[8vh]">
          <p className="text-[11px] tracking-[.3em] text-shell/60 uppercase">Gallery</p>
          <h2 data-rise className="display mt-6 mb-12 max-w-[18ch] text-[clamp(2.2rem,5vw,5rem)]">Look <span className="curve">closer</span></h2>
          <Gallery />
        </section>

        <Footer />
      </main>
      <Motion />
    </>
  );
}
