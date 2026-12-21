import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { PRODUCTS, formatPrice, productHref } from "@/lib/products";

const products = PRODUCTS.filter((p) => p.badge === "Refurbished" && p.category.startsWith("oxygen")).sort(
  (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity)
);
const from = formatPrice(Math.min(...products.flatMap((p) => p.price ?? [])));

// Only units that really cost less than the same model new.
const savings = products.flatMap((p) => {
  const newSlug = p.slug === "refurbished-devilbiss-525ds" ? "drive-devilbiss-525ds" : p.slug.replace("refurbished-", "");
  const twin = PRODUCTS.find((x) => x.slug === newSlug);
  return twin?.price && p.price && twin.price > p.price ? [{ p, newPrice: twin.price, saved: twin.price - p.price }] : [];
});

export const metadata: Metadata = {
  alternates: { canonical: "/oxygen/refurbished" },
  title: `Refurbished Oxygen Concentrators from ${from}`,
  description: `Refurbished portable and home oxygen concentrators from ${from}. Inspected and tested before resale. One self-pay price, delivered the next business day.`,
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Oxygen"
      title="Refurbished Oxygen Concentrators"
      headline="Proven machines. Smaller prices."
      intro="Portable and home units from Inogen, Caire, Philips, Invacare and Drive DeVilbiss, inspected and functionally verified before resale."
      base="/oxygen/refurbished"
      products={products}
      sections={[
        {
          heading: "Refurbished and new prices, side by side",
          body: (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[14px]">
                <thead>
                  <tr className="border-b border-border-strong text-left text-[12px] text-muted-2">
                    <th scope="col" className="py-2.5 pr-4 font-medium">Model</th>
                    <th scope="col" className="py-2.5 pr-4 text-right font-medium">Refurbished</th>
                    <th scope="col" className="py-2.5 pr-4 text-right font-medium">New</th>
                    <th scope="col" className="py-2.5 text-right font-medium">You save</th>
                  </tr>
                </thead>
                <tbody>
                  {savings.map(({ p, newPrice, saved }) => (
                    <tr key={p.slug} className="border-b border-border">
                      <td className="py-2.5 pr-4">
                        <Link href={productHref(p)} className="cursor-pointer font-medium text-text hover:text-link">
                          {p.name.replace("Refurbished ", "")}
                        </Link>
                      </td>
                      <td className="py-2.5 pr-4 text-right tabular-nums">{formatPrice(p.price!)}</td>
                      <td className="py-2.5 pr-4 text-right tabular-nums">{formatPrice(newPrice)}</td>
                      <td className="py-2.5 text-right font-semibold text-text tabular-nums">{formatPrice(saved)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          heading: "What to ask before you buy a used concentrator",
          body: (
            <>
              <p>
                <strong className="text-text">How many hours are on it?</strong> Concentrators log their running time.
                The compressor and the sieve beds wear with hours, not with age.
              </p>
              <p>
                <strong className="text-text">What purity does it measure?</strong> Most concentrators are rated for
                about 87% to 96% oxygen. A used unit should still read inside its own rated range at your flow setting.
              </p>
              <p>
                <strong className="text-text">What does the warranty cover?</strong> Terms differ from one refurbished
                unit to the next, so get yours confirmed by your specialist before you order. All sales are final.
              </p>
              <p>
                More in{" "}
                <Link href="/journal/are-refurbished-oxygen-concentrators-safe" className="text-link underline underline-offset-2">
                  are refurbished oxygen concentrators safe?
                </Link>
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        ["Do I need a prescription for a refurbished oxygen concentrator?", "Yes. A refurbished oxygen concentrator is still a prescription device, so the same rule applies as for a new one. We verify your prescription before it ships."],
        ["Can I fly with a refurbished portable concentrator?", "Yes, when the model itself is accepted for air travel. Being refurbished doesn't change that. Look for \"FAA travel-approved\" on the product page, and tell your airline before you fly."],
        ["How fast does a refurbished unit arrive?", "It ships within 24 hours of your prescription being verified and arrives the next business day, in all 50 states."],
      ]}
      related={[
        { label: "Portable concentrators", href: "/oxygen/portable" },
        { label: "Home concentrators", href: "/oxygen/stationary" },
        { label: "Best budget refurbished picks", href: "/guides/best-budget-refurbished-oxygen-concentrator" },
        { label: "Rent instead", href: "/rentals/oxygen-concentrators" },
        { label: "What concentrators cost", href: "/journal/portable-oxygen-concentrator-cost-price-ranges" },
      ]}
    />
  );
}
