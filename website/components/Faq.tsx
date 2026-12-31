const ASK = "Please make an enquiry and our team will confirm this for you.";
const QA = [
  ["What are the residences like?", "Three-bedroom homes of 380–598 sqm, with private lifts that open into the home. East homes face sunrise and west homes face sunset. Ground-floor homes have gardens of up to 273 sqm."],
  ["Which residence types are available?", "East, Center and West homes, and Ground East and Ground West homes with gardens. Current availability is confirmed privately on enquiry."],
  ["How does the purchasing process work?", ASK],
  ["What payment arrangements are offered?", ASK],
  ["How do I reserve a home?", ASK],
  ["How is the property managed?", "The building offers an enclosed lobby with concierge, and butler service. " + ASK],
  ["What facilities are there?", "An oceanfront pool (8 × 30 metres, with a 393 sqm deck), a 120 sqm gymnasium, a 68 sqm yoga pavilion, a 905 sqm roof garden and a 120 sqm rooftop club."],
  ["Where is it, and how do I get there?", "On a river-mouth peninsula in Tangalle, Sri Lanka, with access to the Southern Expressway and Mattala International Airport nearby. Distances and travel times will be confirmed."],
  ["Can I arrange a private viewing?", "Yes. Viewings are private and by appointment. Request one through the form below."],
];

export default function Faq() {
  return (
    <ul className="border-b border-shell/25 text-left">
      {QA.map(([q, a]) => (
        <li key={q} className="border-t border-shell/25">
          <details name="faq" className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-xl focus-visible:outline-2 focus-visible:outline-gold md:text-2xl [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[62ch] pb-6 leading-relaxed text-shell/80">{a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
