import type { Metadata } from "next";
import AmenityCarousel from "@/components/AmenityCarousel";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Amenities — The Sansun Residences", description: "The pool, gymnasium, yoga pavilion, roof garden and rooftop club at The Sansun Residences." };
const AMENITIES = [
  ["p10-1", "Arrival", "A covered drop-off leads into an enclosed lobby and concierge."],
  ["p10-0", "Pool", "8 × 30 metres, with a 393 sqm deck facing the beach."],
  ["p09-0", "Gymnasium", "120 sqm, fully enclosed on the ground floor."],
  ["p09-1", "Yoga pavilion", "68 sqm, covered and cooled by the ocean breeze."],
  ["p08-0", "Roof garden", "905 sqm open to the sky, for both ends of the day."],
  ["p10-2", "Rooftop club", "A 120 sqm function room with sunset views."],
];

export default function Amenities() {
  return (
    <>
      <main id="main-content" className="bg-night">
        <h1 className="sr-only">Amenities, The Sansun Residences</h1>
        <AmenityCarousel items={AMENITIES} />

        <Footer />
      </main>

    </>
  );
}
