import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — The Sansun Residences",
  description: "Request a private introduction, pricing details or a viewing at The Sansun Residences, Tangalle, Sri Lanka.",
};

// brochure, floor plans, specifications and property information: set `file` (a path under /public) once the real document exists
const DOCS = [["Property brochure", ""], ["Floor plans", ""], ["Project specifications", ""], ["Property information", ""]];
const direct = "border-b border-shell/50 pb-1 text-sm tracking-[.18em] uppercase transition-colors hover:border-gold hover:text-gold focus-visible:text-gold";

export default function Contact() {
  return (
    <main id="main-content" className="bg-night">
      <section className="px-[4vw] pt-[22vh] pb-[10vh] text-center">
        <p className="text-[11px] tracking-[.3em] text-shell/60 uppercase">By introduction</p>
        <h1 className="display mt-6 text-[clamp(2.6rem,7vw,7rem)]">Request an <span className="curve">introduction</span></h1>
        <p className="mx-auto mt-6 max-w-[34ch] leading-relaxed text-shell/85">Viewings are private and by appointment.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {SITE.whatsapp && <a href={`https://wa.me/${SITE.whatsapp}`} className={direct}>WhatsApp</a>}
          {SITE.email && <a href={`mailto:${SITE.email}`} className={direct}>Email</a>}
          {SITE.phone && <a href={`tel:${SITE.phone}`} className={direct}>{SITE.phone}</a>}
        </div>
        {!(SITE.whatsapp || SITE.email || SITE.phone) && <p className="mt-10 text-sm text-shell/60">Direct contact details will be published here shortly. Please use the form.</p>}
      </section>

      <section id="enquire" className="mx-auto max-w-3xl scroll-mt-24 px-[4vw] pb-[12vh]">
        <h2 className="display mb-10 text-4xl md:text-5xl">Send an <span className="curve">enquiry</span></h2>
        <EnquiryForm />
        <p className="mt-6 text-sm text-shell/60">To schedule an appointment, choose a contact method and mention a preferred date in your message.</p>
      </section>

      <section className="mx-auto max-w-3xl px-[4vw] pb-[12vh]">
        <h2 className="display mb-8 text-4xl md:text-5xl">Resources</h2>
        <ul className="border-b border-shell/25">
          {DOCS.map(([name, file]) => (
            <li key={name} className="flex items-center justify-between gap-4 border-t border-shell/25 py-4">
              <span className="font-serif text-2xl">{name}</span>
              {file ? <a href={file} download className={direct}>Download</a> : <span className="text-sm text-shell/60">On request</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-[4vw] pb-[14vh]">
        <h2 className="display mb-8 text-4xl md:text-5xl">Questions</h2>
        <Faq />
      </section>
      <Footer />
    </main>
  );
}
