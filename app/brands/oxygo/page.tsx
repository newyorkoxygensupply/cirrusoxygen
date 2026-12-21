import type { Metadata } from "next";
import { BrandHub, type BrandFaq } from "@/components/BrandHub";

export const metadata: Metadata = {
  alternates: { canonical: "/brands/oxygo" },
  title: "OxyGo Portable Oxygen Concentrators",
  description:
    "The OxyGo lineup CIRRUS carries: FIT, FIT+, NEXT, and NEXT NG portable concentrators. Cash-pay, ships within 24 hours.",
};

const FAQS: BrandFaq[] = [
  [
    "What's the difference between the OxyGo FIT and OxyGo NEXT?",
    "The FIT is the lighter unit at 2.8 lbs, with 3 pulse-dose settings and 2.7 to 5 hours of battery life. The NEXT weighs 4.7 lbs, offers 6 pulse-dose settings and 6.5 to 13 hours of battery life, and carries a longer 5-year warranty on the concentrator itself (vs. 3 years on the FIT).",
  ],
  [
    "Is the OxyGo FIT+ the same as the FIT?",
    "No — the FIT+ is a separate, newer model at 2.9 lbs (single battery). It adds a 4th pulse-dose setting and runs slightly longer, up to 5.75 hours on the double battery compared with up to 5 on the FIT.",
  ],
  [
    "Are OxyGo concentrators FAA-approved?",
    "The OxyGo FIT and OxyGo NEXT are listed in our catalog as FAA-approved for in-flight use. The manufacturer states that the FIT+ and NEXT NG meet the FAA's acceptance criteria for use on board aircraft. Airlines still require advance notice and a physician's letter; check your carrier's specific policy before flying.",
  ],
  [
    "Is a prescription required for an OxyGo concentrator?",
    "Yes. Oxygen concentrators are prescription medical devices regardless of brand. CIRRUS verifies a valid prescription before any oxygen concentrator order ships.",
  ],
  [
    "Does CIRRUS ship OxyGo concentrators nationwide?",
    "Yes — orders ship to all 50 states, within 24 hours of prescription verification, and arrive the next business day. CIRRUS is a cash-pay retailer only: no insurance, Medicaid, or Medicare billing.",
  ],
];

export default function Page() {
  return (
    <BrandHub
      brand="OxyGo"
      slug="oxygo"
      heading="OxyGo Portable Oxygen Concentrators"
      intro="OxyGo builds compact portable concentrators across four current models — FIT, FIT+, NEXT, and NEXT NG — sized for daily carry rather than home continuous-flow use. Cash-pay, shipped within 24 hours and delivered the next business day."
      categoryOrder={["oxygen-portable"]}
      faqs={FAQS}
    />
  );
}
