import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { PRODUCTS } from "@/lib/products";

const products = PRODUCTS.filter(
  (p) => p.category === "oxygen-portable" && p.specs?.some(([label]) => label === "Continuous Flow")
);

export const metadata: Metadata = {
  alternates: { canonical: "/oxygen/continuous-flow-portable" },
  title: "Continuous Flow Portable Oxygen Concentrators",
  description:
    "Portable oxygen concentrators with true continuous flow up to 3 LPM, plus pulse dose, from Caire, O2 Concepts and Philips. Delivered the next business day.",
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Oxygen"
      title="Continuous Flow Portable Oxygen Concentrators"
      headline="Steady flow that travels with you."
      intro="Most portables only send oxygen when you inhale. These also run a constant stream, up to 3 liters a minute."
      base="/oxygen/continuous-flow-portable"
      products={products}
      sections={[
        {
          heading: "Who needs continuous flow in a portable?",
          body: (
            <>
              <p>
                Some prescriptions call for continuous flow, often for use during sleep or with a CPAP or BiPAP machine.
                If yours does, a pulse-only portable is not a substitute. Your doctor or respiratory therapist can tell
                you which one you were prescribed.
              </p>
              <p>
                If pulse dose works for you, you can carry far less:{" "}
                <Link href="/oxygen/portable" className="text-link underline underline-offset-2">
                  pulse-dose portables
                </Link>{" "}
                start at 2.8 pounds.
              </p>
            </>
          ),
        },
        {
          heading: "The trade-off is weight and battery",
          body: (
            <p>
              A constant stream takes a bigger compressor. The Caire Eclipse 5 weighs 18.4 pounds with its battery, the
              Oxlife Independence 16.7 pounds without batteries, and the Philips SimplyGo 10 pounds. Battery times are also much
              shorter on continuous flow than on pulse. The SimplyGo runs 0.9 hours at 2 LPM continuous, against 3 hours
              at pulse setting 2.
            </p>
          ),
        },
      ]}
      faqs={[
        ["What is the difference between pulse dose and continuous flow?", "Pulse dose senses each breath and delivers a short burst as you inhale. Continuous flow delivers oxygen constantly, measured in liters a minute. A pulse setting of 3 is not the same as 3 liters a minute."],
        ["What is the highest continuous flow from a portable concentrator?", "3 liters a minute among the models we carry, from the Caire Eclipse 5 and the O2 Concepts Oxlife Independence. For more than that you need a home unit."],
        ["Can I fly with one of these?", "Every model on this page is marked FAA travel-approved in our catalog. Tell your airline ahead of time, and bring enough battery for the flight plus delays."],
      ]}
      related={[
        { label: "All portable concentrators", href: "/oxygen/portable" },
        { label: "Pulse dose vs. continuous flow", href: "/journal/pulse-dose-vs-continuous-flow-oxygen" },
        { label: "Eclipse 5 vs. Rove 6", href: "/compare/caire-eclipse-5-vs-inogen-rove-6" },
        { label: "Rent an Eclipse 5", href: "/rentals/caire-eclipse-5-weekly-rental" },
      ]}
    />
  );
}
