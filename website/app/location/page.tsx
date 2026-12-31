import type { Metadata } from "next";
import { Location, Progress } from "@/components/Sections";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export const metadata: Metadata = { title: "Location — The Sansun Residences", description: "Where The Sansun Residences stands in Tangalle, Sri Lanka, and construction progress." };

export default function LocationPage() {
  return (
    <>
      <main id="main-content" className="bg-night pt-[12vh]">
        <h1 className="sr-only">Location, The Sansun Residences</h1>
        <Location />
        <Progress />

        <Footer />
      </main>
      <Motion />
    </>
  );
}
