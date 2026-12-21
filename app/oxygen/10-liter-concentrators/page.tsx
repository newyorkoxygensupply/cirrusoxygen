import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { PRODUCTS } from "@/lib/products";
import { priceFrom } from "@/lib/pitch";

const SLUGS = [
  "caire-newlife-intensity-10",
  "invacare-platinum-10",
  "refurbished-invacare-platinum-10",
  "caire-home-concentrator-10l-weekly-rental",
  "caire-home-concentrator-10l-monthly-rental",
];
const products = SLUGS.flatMap((slug) => PRODUCTS.find((p) => p.slug === slug) ?? []);
const from = priceFrom(products.filter((p) => p.badge !== "Rental"));

export const metadata: Metadata = {
  alternates: { canonical: "/oxygen/10-liter-concentrators" },
  title: "10 Liter Oxygen Concentrators for Home",
  description: `High-flow 10 LPM home oxygen concentrators from Caire and Invacare, from ${from}. New, refurbished or by the week. Delivered the next business day.`,
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Oxygen"
      title="10 Liter Oxygen Concentrators"
      headline="High flow, at home."
      intro="For prescriptions above 5 liters a minute. Buy new, save on a refurbished unit, or rent by the week or month."
      base="/oxygen/10-liter-concentrators"
      products={products}
      sections={[
        {
          heading: "Do you need 10 liters?",
          body: (
            <>
              <p>
                Your prescription decides. Most home concentrators stop at 5 liters a minute (LPM). If yours is written
                above that, you need a high-flow unit, and the two we carry cover 2 to 10 LPM.
              </p>
              <p>
                If your prescription is below 2 LPM, a 10 liter machine is the wrong choice, because neither model is
                rated under 2 LPM. A{" "}
                <Link href="/oxygen/stationary" className="text-link underline underline-offset-2">
                  5 liter home unit
                </Link>{" "}
                starts at 0.5 LPM, and is lighter and uses less power. Never change your flow setting without your doctor.
              </p>
            </>
          ),
        },
        {
          heading: "What changes when you go from 5 to 10 liters",
          body: (
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>Weight: 53 to 58 pounds, against 36 pounds for the Caire Companion 5.</li>
              <li>Power: up to 585 to 590 watts, against 350 watts at most for the Companion 5.</li>
              <li>Sound: 55 dBA for the NewLife Intensity 10 and under 58 dBA for the Platinum 10, against 43.7 dBA for the Companion 5.</li>
            </ul>
          ),
        },
      ]}
      faqs={[
        ["Is there a portable 10 liter oxygen concentrator?", "Not in our catalog. The highest continuous flow from a battery-powered portable we carry is 3 LPM. The numbers on pulse-dose portables are settings, not liters a minute."],
        ["Can I rent a 10 liter concentrator?", "Yes. We rent the Caire 10 liter home unit by the week or the month, with a valid prescription."],
        ["Does a 10 liter concentrator need a prescription?", "Yes. We verify it before the unit ships. It then leaves within 24 hours and arrives the next business day."],
      ]}
      related={[
        { label: "All home concentrators", href: "/oxygen/stationary" },
        { label: "NewLife Intensity 10 vs. Platinum 10", href: "/compare/caire-newlife-intensity-10-vs-invacare-platinum-10" },
        { label: "Best home concentrators", href: "/guides/best-stationary-oxygen-concentrator-for-home-use" },
        { label: "Refurbished units", href: "/oxygen/refurbished" },
      ]}
    />
  );
}
