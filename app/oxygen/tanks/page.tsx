import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { RegulatorGaugeShowcase } from "@/components/RegulatorGaugeShowcase";
import { PinIndexValveShowcase } from "@/components/PinIndexValveShowcase";

export const metadata: Metadata = {
  alternates: { canonical: "/oxygen/tanks" },
  title: "Oxygen Tanks, Cylinders & Regulators",
  description: "Medical-grade oxygen tanks and cylinders in all sizes, from portable M4/M6 to large H-tanks, with regulators and accessories. Tanks ship empty.",
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Oxygen"
      title="Oxygen Tanks & Cylinders"
      headline="No outlet. No problem."
      intro="Backup and supplemental oxygen in every size, from an ultra-compact M4 to a 6,910-liter H tank. Tanks ship empty, ready for a local supplier to fill. Add the regulator, cart or bag that makes it effortless."
      base="/oxygen/tanks"
      science={[
        {
          eyebrow: "Two-stage pressure reduction",
          heading: "From 2,000 psi to a number you can breathe.",
          imageSide: "right",
          visual: <RegulatorGaugeShowcase />,
          body: (
            <>
              <p>
                A full cylinder holds gas at pressure no one could inhale directly. A two-stage
                regulator steps it down — a spring-loaded diaphragm at each stage — to a steady
                delivery pressure, while a Bourdon-tube gauge on the same body reads remaining
                content, full to empty, so you know before it runs out.
              </p>
              <p className="mt-3 text-[13px] text-muted-2">
                How tanks compare to concentrators day-to-day, in{" "}
                <Link href="/journal/portable-concentrators-vs-oxygen-tanks" className="text-link underline underline-offset-2 hover:no-underline">
                  portable concentrators vs. oxygen tanks
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          eyebrow: "A mechanical safety interlock",
          heading: "It can't connect to the wrong gas.",
          imageSide: "left",
          visual: <PinIndexValveShowcase />,
          body: (
            <p>
              Medical oxygen cylinders use the CGA-870 pin-index system: two pins on the
              regulator yoke, in a position specific to oxygen, that only seat into a matching
              valve post. A regulator built for a different gas simply won&rsquo;t dock — the
              mismatch is physical, not a label someone could miss.
            </p>
          ),
        },
      ]}
      faqs={[
        [
          "Do your oxygen tanks come filled?",
          "No. Every tank ships empty. You have it filled locally by a medical oxygen supplier before you use it.",
        ],
        [
          "Do I need a prescription to buy an oxygen tank?",
          "Not for the empty tank. The supplier who fills it will ask for a prescription, because medical oxygen is a prescription drug in most cases.",
        ],
        [
          "Where can I get an oxygen tank filled?",
          "Ask medical oxygen suppliers near you. Call before you order a tank, because some only exchange their own tanks and won't fill one you own.",
        ],
      ]}
    />
  );
}
