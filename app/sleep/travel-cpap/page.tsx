import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { PRODUCTS } from "@/lib/products";
import { priceFrom } from "@/lib/pitch";

const products = PRODUCTS.filter((p) => p.category === "sleep-travel");

export const metadata: Metadata = {
  alternates: { canonical: "/sleep/travel-cpap" },
  title: "Travel CPAP Machines",
  description: `Travel CPAP machines from ResMed, Transcend and Philips, from 0.66 lbs and ${priceFrom(products)}. No insurance needed. Delivered the next business day.`,
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Sleep"
      title="Travel CPAP Machines"
      headline="Your therapy fits in your bag."
      intro="Full auto-adjusting therapy, from 0.66 pounds. Buy one for good, or rent one for a single trip."
      base="/sleep/travel-cpap"
      products={products}
      sections={[
        {
          heading: "How to choose",
          body: (
            <>
              <p>
                <strong className="text-text">Check your mask first.</strong> Some travel machines only work with certain
                masks or need an adapter. Tell your specialist which mask you wear before you order.
              </p>
              <p>
                <strong className="text-text">Think about power.</strong> If you camp or fly overnight, ask which battery
                fits. Batteries are usually sold separately.
              </p>
              <p>
                <strong className="text-text">Only one or two trips a year?</strong>{" "}
                <Link href="/rentals/cpap-bipap" className="text-link underline underline-offset-2">
                  Renting a travel CPAP
                </Link>{" "}
                for a week may cost less than buying.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        ["Can I take a CPAP on a plane?", "Yes. US airlines treat a CPAP as a medical device, so it doesn't count toward your carry-on limit. Keep it with you instead of checking it. To use it during the flight, ask your airline first."],
        ["Do I need a prescription for a travel CPAP?", "Yes, the same as for a full-size machine. If you already use CPAP, your current prescription usually covers it. We verify it before the machine ships."],
        ["Can a travel CPAP replace my home machine?", "It can deliver the same prescribed pressure, but many people keep both. A home machine often adds a built-in humidifier, which only one of these three has."],
      ]}
      related={[
        { label: "All CPAP machines", href: "/sleep/cpap" },
        { label: "AirMini vs. Transcend 365", href: "/compare/resmed-airmini-vs-transcend-365-auto" },
        { label: "Best travel CPAP for frequent flyers", href: "/guides/best-travel-cpap-for-frequent-flyers" },
        { label: "Flying with a CPAP", href: "/journal/travel-cpap-tsa-airlines-second-machine" },
      ]}
    />
  );
}
