import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { CPAP_FAQS } from "@/lib/buying-facts";
import { PressureTitrationShowcase } from "@/components/PressureTitrationShowcase";
import { AHITimelineShowcase } from "@/components/AHITimelineShowcase";

export const metadata: Metadata = {
  alternates: { canonical: "/sleep/cpap" },
  title: "CPAP Machines for Sale, No Insurance Needed",
  description: "CPAP machines from ResMed, Philips, Fisher & Paykel and more, including travel models from 0.66 lbs. One self-pay price. Delivered next business day.",
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Sleep"
      title="CPAP Machines"
      headline="Remarkably smart. Surprisingly light."
      intro="Auto-adjusting pressure. Built-in humidifiers. A travel CPAP that weighs just 0.66 pounds. Find the ResMed, Philips or Fisher & Paykel that fits your nights."
      base="/sleep/cpap"
      pillar={{ label: "Shop the ResMed lineup", href: "/brands/resmed" }}
      science={[
        {
          eyebrow: "Not one fixed number",
          heading: "The pressure moves with you.",
          imageSide: "right",
          visual: <PressureTitrationShowcase />,
          body: (
            <>
              <p>
                An auto-titrating machine doesn&rsquo;t hold a single cmH2O setting all night —
                it continuously adjusts within a prescribed range as it detects resistance,
                easing off when your airway is open and stepping up when it isn&rsquo;t.
              </p>
              <p className="mt-3 text-[13px] text-muted-2">
                What the machine is actually reading, in{" "}
                <Link href="/journal/cpap-pressure-what-auto-titrating-actually-adjusts" className="text-link underline underline-offset-2 hover:no-underline">
                  what auto-titrating pressure actually adjusts
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          eyebrow: "What AHI is measuring",
          heading: "The gaps are the number.",
          imageSide: "left",
          visual: <AHITimelineShowcase />,
          body: (
            <>
              <p>
                AHI counts how often breathing effort drops out or stops each hour — the gaps in
                the top line. Therapy&rsquo;s entire job is closing those gaps, which is what the
                steadier line underneath represents.
              </p>
              <p className="mt-3 text-[13px] text-muted-2">
                How the score is graded mild to severe, in{" "}
                <Link href="/journal/ahi-number-explained-mild-moderate-severe" className="text-link underline underline-offset-2 hover:no-underline">
                  the AHI number explained
                </Link>
                .
              </p>
            </>
          ),
        },
      ]}
      faqs={CPAP_FAQS}
    />
  );
}
