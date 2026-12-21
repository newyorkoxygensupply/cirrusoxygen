import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { productsByCategory } from "@/lib/products";
import { priceFrom } from "@/lib/pitch";

const products = productsByCategory("cpap-rental");
const weekly = priceFrom(products.filter((p) => p.slug.includes("weekly")));
const monthly = priceFrom(products.filter((p) => p.slug.includes("monthly")));

export const metadata: Metadata = {
  alternates: { canonical: "/rentals/cpap-bipap" },
  title: "CPAP & BiPAP Machine Rental",
  description: `Rent a CPAP, travel CPAP or BiPAP machine from ${weekly} a week or ${monthly} a month. No insurance needed. Delivered the next business day.`,
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Rentals"
      title="CPAP & BiPAP Rentals"
      headline="Sleep well anywhere, for as long as you need."
      intro={`ResMed, Fisher & Paykel, Transcend, Luna and Philips machines from ${weekly} a week or ${monthly} a month.`}
      base="/rentals/cpap-bipap"
      products={products}
      sections={[
        {
          heading: "Good reasons to rent",
          body: (
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>A trip where you&rsquo;d rather not pack your home machine.</li>
              <li>Your own machine is being repaired or replaced.</li>
              <li>You want to live with a model before you buy it.</li>
            </ul>
          ),
        },
        {
          heading: "What comes with it",
          body: (
            <p>
              The machine, tubing and power supply. Masks are sold separately for hygiene and fit. If you don&rsquo;t have
              one yet, see our{" "}
              <Link href="/sleep/accessories" className="text-link underline underline-offset-2">
                CPAP masks
              </Link>
              . The minimum rental is 7 days.
            </p>
          ),
        },
      ]}
      faqs={[
        ["Do I need a prescription to rent a CPAP machine?", "Yes. CPAP and BiPAP machines need a valid prescription whether you rent or buy. We verify it before the machine ships."],
        ["Is it cheaper to rent or buy a CPAP?", "For a single week, renting costs less than buying the same machine. Monthly rental can pass the price of buying within one to two months on some models, so check both prices."],
        ["Can I rent a travel CPAP?", "Yes. The ResMed AirMini and Transcend 365 are both available by the week or the month."],
      ]}
      related={[
        { label: "All rentals", href: "/rentals" },
        { label: "Oxygen concentrator rentals", href: "/rentals/oxygen-concentrators" },
        { label: "Travel CPAP machines", href: "/sleep/travel-cpap" },
        { label: "Buy a CPAP machine", href: "/sleep/cpap" },
      ]}
    />
  );
}
