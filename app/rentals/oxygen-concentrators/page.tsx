import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { productsByCategory } from "@/lib/products";
import { priceFrom } from "@/lib/pitch";

const products = productsByCategory("oxygen-rental");
const weekly = priceFrom(products.filter((p) => p.slug.includes("weekly")));
const monthly = priceFrom(products.filter((p) => p.slug.includes("monthly")));

export const metadata: Metadata = {
  alternates: { canonical: "/rentals/oxygen-concentrators" },
  title: "Oxygen Concentrator Rental by Week or Month",
  description: `Rent a portable or home oxygen concentrator from ${weekly} a week or ${monthly} a month. No insurance needed. Delivered the next business day in all 50 states.`,
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Rentals"
      title="Oxygen Concentrator Rentals"
      headline="Oxygen for the trip, not forever."
      intro={`Portable units for travel and home units up to 10 liters a minute. From ${weekly} a week or ${monthly} a month, delivered to your door.`}
      base="/rentals/oxygen-concentrators"
      products={products}
      sections={[
        {
          heading: "How renting works",
          body: (
            <ol className="flex list-decimal flex-col gap-2 pl-5">
              <li>
                Pick a unit and your dates in the{" "}
                <Link href="/rentals#book" className="text-link underline underline-offset-2">
                  rental calculator
                </Link>
                . The minimum is 7 days.
              </li>
              <li>We verify your prescription and confirm availability by phone or email.</li>
              <li>Your unit ships within 24 hours and arrives the next business day.</li>
            </ol>
          ),
        },
        {
          heading: "What comes with it",
          body: (
            <p>
              The concentrator, battery, AC and DC chargers, carrying case and cannula for portable units. If you fly, ask
              for an extra battery. Airlines often expect more battery time than the length of the flight.
            </p>
          ),
        },
        {
          heading: "A month often costs little more than a week",
          body: (
            <p>
              The Philips 5 liter home unit is $459 for a week and $500 for a month. If you may need it longer, compare
              both prices first. Past about two to three months, buying the same model is usually cheaper. The{" "}
              <Link href="/rentals" className="text-link underline underline-offset-2">
                rent or buy table
              </Link>{" "}
              shows the point for each model.
            </p>
          ),
        },
      ]}
      faqs={[
        ["Do I need a prescription to rent an oxygen concentrator?", "Yes. Renting follows the same rule as buying. We verify your prescription before the unit ships."],
        ["Can I rent one for a flight or a cruise?", "Yes. The Inogen Rove 4, Inogen Rove 6, Caire FreeStyle Comfort and Caire Eclipse 5 are marked FAA travel-approved in our catalog. Tell your airline or cruise line in advance."],
        ["Does insurance or Medicare pay for this rental?", "We don't bill insurance, Medicaid or Medicare. The price you see is what you pay us."],
      ]}
      related={[
        { label: "All rentals", href: "/rentals" },
        { label: "CPAP & BiPAP rentals", href: "/rentals/cpap-bipap" },
        { label: "Renting vs. buying", href: "/journal/renting-vs-buying-oxygen-concentrator" },
        { label: "Refurbished units", href: "/oxygen/refurbished" },
      ]}
    />
  );
}
