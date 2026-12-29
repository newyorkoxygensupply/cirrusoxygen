import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { BreathCycleShowcase } from "@/components/BreathCycleShowcase";
import { formatPrice, getProduct, productHref, type Category } from "@/lib/products";

const LINK = "cursor-pointer text-link underline underline-offset-2 hover:no-underline";

// Current models by where they are used. Prices are read from the catalog.
const TYPES: { type: string; use: string; category: Category; slugs: string[] }[] = [
  { type: "Home care", use: "Stable patients on set prescriptions", category: "sleep-bipap", slugs: ["resmed-astral-100", "resmed-astral-150"] },
  { type: "Transport and emergency", use: "Ambulances, aircraft and moves between units", category: "ventilator", slugs: ["draeger-oxylog-ve300", "zoll-aev", "draeger-oxylog-3000-plus", "zoll-emv-plus", "zoll-z-vent-731", "hamilton-t1"] },
  { type: "Step-down and general care", use: "Everyday hospital ventilation, invasive or by mask", category: "ventilator", slugs: ["mindray-sv300", "mindray-sv600", "draeger-savina-300", "getinge-servo-air", "hamilton-c1", "draeger-evita-v600", "hamilton-c3"] },
  { type: "Full ICU", use: "The widest range of modes and monitoring", category: "ventilator", slugs: ["mindray-sv800", "getinge-servo-u", "draeger-evita-infinity-v500", "hamilton-c6", "draeger-evita-v800"] },
  { type: "Newborn", use: "Neonatal intensive care", category: "ventilator", slugs: ["draeger-babylog-vn500", "draeger-babylog-vn800", "getinge-servo-n"] },
  { type: "MRI", use: "Ventilation inside the scanner room", category: "ventilator", slugs: ["hamilton-mr1"] },
];

const ROWS = TYPES.map((t) => {
  const models = t.slugs.map((s) => getProduct(t.category, s)!);
  const prices = models.map((m) => m.price!);
  const [low, high] = [Math.min(...prices), Math.max(...prices)];
  return { ...t, models, range: low === high ? formatPrice(low) : `${formatPrice(low)} to ${formatPrice(high)}` };
});
const range = (type: string) => ROWS.find((r) => r.type === type)!.range;

const FAQS: [string, string][] = [
  [
    "How much does a ventilator cost?",
    `It depends on where it will be used. In our catalog, transport ventilators cost ${range("Transport and emergency")}, step-down and general care models ${range("Step-down and general care")}, and full ICU ventilators ${range("Full ICU")}. Home-care ventilators cost ${range("Home care")}.`,
  ],
  [
    "Do you need a prescription to buy a ventilator?",
    "Yes. Ventilators are prescription devices in the United States. Your concierge specialist confirms the paperwork before an order ships.",
  ],
  [
    "Can a ventilator be used at home?",
    "Some can. Home ventilators such as the ResMed Astral are made for stable patients outside a hospital. A doctor has to prescribe the ventilator and its settings, and everyone who helps with care needs training on it.",
  ],
  [
    "What is the difference between a ventilator and a CPAP or BiPAP machine?",
    "A CPAP holds the airway open with steady air pressure while you breathe on your own. A BiPAP uses a higher pressure as you breathe in and a lower one as you breathe out. A ventilator can take over some or all of the work of breathing.",
  ],
  [
    "Is an oxygen concentrator a ventilator?",
    "No. A concentrator supplies oxygen for you to breathe in, but it does not move air in or out of your lungs.",
  ],
];

export const metadata: Metadata = {
  alternates: { canonical: "/ventilators" },
  title: "Ventilator Prices: ICU, Transport & Home Models",
  description: `Compare ventilator prices by type: transport ${range("Transport and emergency")}, full ICU ${range("Full ICU")}. Hamilton, Dräger, Getinge, Mindray and Zoll.`,
};

export default function Page() {
  return (
    <ProductListing
      pillar={{ label: "Procuring for a facility? Read the guide", href: "/ventilators/guide" }}
      eyebrow="Institutional"
      title="Ventilators"
      headline="Extraordinary capability. Ready for your team."
      intro="ICU, transport and MRI-conditional ventilators from Hamilton Medical, Dräger, Getinge, Mindray and Zoll. One specialist handles your quote, procurement and service contract."
      base="/ventilators"
      science={[
        {
          eyebrow: "Not a symmetric cycle",
          heading: "A shorter breath in, a longer breath out.",
          imageSide: "right",
          visual: <BreathCycleShowcase />,
          body: (
            <>
              <p>
                Mechanical ventilation doesn&rsquo;t move air in and out on equal time —
                inspiration runs on a controlled, shorter phase, expiration is passive and roughly
                twice as long, the same I:E timing every class in this catalog is built around,
                from transport units to full ICU platforms.
              </p>
              <p className="mt-3 text-[13px] text-muted-2">
                How the classes actually differ in capability and price, in{" "}
                <Link href="/journal/ventilator-classes-icu-transport-mri-explained" className="text-link underline underline-offset-2 hover:no-underline">
                  ICU, transport, and MRI-conditional ventilators explained
                </Link>
                .
              </p>
            </>
          ),
        },
      ]}
      sections={[
        {
          heading: "What a ventilator costs, by type",
          body: (
            <>
              <p>
                The care setting drives the price more than the brand. A transport ventilator is built around weight and
                battery life. An ICU ventilator adds more breathing modes and closer monitoring.
              </p>
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Ventilator prices by type">
                <table className="w-full min-w-[600px] border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-border-strong text-left text-[12px] text-muted-2">
                      <th scope="col" className="py-2.5 pr-4 font-medium">Type</th>
                      <th scope="col" className="py-2.5 pr-4 font-medium">Price</th>
                      <th scope="col" className="py-2.5 font-medium">Models</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r.type} className="border-b border-border align-top">
                        <th scope="row" className="py-3 pr-4 text-left font-medium text-text">
                          {r.type}
                          <span className="mt-0.5 block text-[12px] font-normal text-muted-2">{r.use}</span>
                        </th>
                        <td className="py-3 pr-4 whitespace-nowrap text-text tabular-nums">{r.range}</td>
                        <td className="py-3">
                          {r.models.map((m, i) => (
                            <span key={m.slug}>
                              {i > 0 && ", "}
                              <Link href={productHref(m)} className={LINK}>{m.name}</Link>
                            </span>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                The purchase price is only part of the cost. Plan for{" "}
                <Link href="/journal/ventilator-service-contracts-biomed" className={LINK}>service and maintenance</Link>, circuits and filters too.
              </p>
            </>
          ),
        },
      ]}
      faqs={FAQS}
      related={[
        { label: "Ventilator procurement guide", href: "/ventilators/guide" },
        { label: "Hospital or home ventilation", href: "/journal/hospital-vs-home-ventilation-line" },
        { label: "Ventilator service contracts", href: "/journal/ventilator-service-contracts-biomed" },
      ]}
    />
  );
}
