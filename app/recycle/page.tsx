import type { Metadata } from "next";
import { EditorialHero } from "@/components/EditorialPage";
import { faqJsonLd } from "@/lib/schema";
import { RecycleForm } from "./RecycleForm";

export const metadata: Metadata = {
  alternates: { canonical: "/recycle" },
  title: "Recycle Oxygen Concentrators & CPAP Machines",
  description:
    "Have an oxygen concentrator, CPAP or BiPAP machine you no longer use? Tell us what you have and where it is, and we follow up about shipping or pickup.",
};

const FAQS: [string, string][] = [
  ["What equipment can I send?", "Home and portable oxygen concentrators, CPAP and BiPAP machines and related respiratory equipment. Tell us the brand, model and condition in the form."],
  ["Does it have to work?", "No. Working and non-working equipment are both welcome. Tell us the condition so we can plan."],
  ["What should I do before sending it?", "Remove tubing, masks, cannulas, filters and any memory card, wipe down the outside, and leave out prescriptions and personal papers."],
  ["What should I not ship?", "Do not ship oxygen cylinders or damaged lithium batteries. Call us about those first."],
];

export default function Page() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />
      <EditorialHero
        eyebrow="Recycling"
        title="Done with it? Send it on."
        intro="Tell us about the respiratory equipment you no longer use and where it is. A specialist follows up about a shipping label or pickup."
      />
      <section className="grid grid-cols-1 gap-12 px-8 py-16 md:mx-auto md:max-w-[1240px] md:grid-cols-[1.2fr_1fr] md:gap-20">
        <div>
          <h2 className="mb-6 text-[24px] font-semibold">What do you have?</h2>
          <RecycleForm />
        </div>
        <div>
          <h2 className="mb-2 text-[24px] font-semibold">Common questions</h2>
          {FAQS.map(([q, a]) => (
            <div key={q} className="border-b border-border py-5 last:border-b-0">
              <h3 className="text-[15px] font-semibold">{q}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
