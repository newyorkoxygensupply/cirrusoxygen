import type { Metadata } from "next";
import { BrandHub, type BrandFaq } from "@/components/BrandHub";

export const metadata: Metadata = {
  alternates: { canonical: "/brands/drager" },
  title: "Dräger Ventilators — ICU, Transport & Neonatal",
  description:
    "The Dräger lineup CIRRUS carries: Evita V800/V600/Infinity V500 ICU ventilators, Savina 300, Oxylog 3000 Plus and VE300 transport ventilators, and the Babylog VN800/VN500 neonatal line.",
};

const FAQS: BrandFaq[] = [
  [
    "What's the difference between the Dräger Evita and Oxylog lines?",
    "Evita (V800, V600, Infinity V500) are full ICU ventilators built for ongoing critical-care ventilation with the broadest mode sets. Oxylog (3000 Plus, VE300) are transport ventilators — lighter, battery-powered, built to move a ventilated patient between departments or in an ambulance rather than sit permanently at a bedside.",
  ],
  [
    "What's the difference between the Dräger Babylog VN800 and VN500?",
    "Both are built for the smallest patients, with leak compensation (Volume Guarantee is an option on the VN500). The VN800 is the newer platform with an 18.3\" touchscreen and added HFO and CPAP modes; the VN500 is the prior-generation unit with a 17\" touchscreen, for neonatal and pediatric patients.",
  ],
  [
    "Does the Dräger Savina 300 need a compressed air supply?",
    "No. The Savina 300 is driven by its own turbine, so it doesn't need compressed air from the wall. Its internal battery typically lasts 45 minutes, or up to 5 hours with the optional extension, which helps when moving patients or when mains power is interrupted.",
  ],
  [
    "Is a prescription required to buy a Dräger ventilator?",
    "No — these are institutional/clinical capital equipment purchases (hospitals, EMS, transport, NICU), not consumer prescription devices, so the standard CIRRUS prescription-verification flow for oxygen and CPAP/BiPAP equipment doesn't apply here.",
  ],
  [
    "Does CIRRUS ship Dräger ventilators nationwide?",
    "Yes — CIRRUS ships these as institutional orders to all 50 states. As with every device on the site, CIRRUS is a cash-pay retailer only: no insurance, Medicaid, or Medicare billing.",
  ],
];

export default function Page() {
  return (
    <BrandHub
      brand="Dräger"
      slug="drager"
      heading="Dräger Ventilators"
      intro="Dräger's full ventilation range — Evita ICU ventilators, the turbine-driven Savina 300, Oxylog transport ventilators, and the Babylog neonatal line — institutional and clinical equipment, not consumer devices. Cash-pay, shipped nationwide."
      categoryOrder={["ventilator"]}
      faqs={FAQS}
    />
  );
}
