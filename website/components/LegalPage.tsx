import Footer from "@/components/Footer";

export default function LegalPage({ title }: { title: string }) {
  return (
    <main id="main-content" className="bg-night">
      <section className="min-h-[70svh] px-[4vw] pt-[22vh] pb-[10vh]">
        <h1 className="display text-[clamp(2.6rem,6vw,6rem)]">{title}</h1>
        <p className="mt-8 max-w-[52ch] leading-relaxed text-shell/70">The full text will be published here once it has been provided by the developer.</p>
      </section>
      <Footer />
    </main>
  );
}
