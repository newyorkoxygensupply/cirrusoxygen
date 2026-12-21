import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero, EditorialSection, StatRow } from "@/components/EditorialPage";
import { StandardGraphic } from "@/components/EditorialGraphics";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  alternates: { canonical: "/the-standard" },
  title: "The CIRRUS Standard: Clear Specs, One Price",
  description: "Published specs, one clear self-pay price, plain labels on every refurbished and discontinued unit, and one specialist for your order.",
};

export default function Page() {
  return (
    <div>
      <EditorialHero
        graphic={<StandardGraphic />}
        eyebrow="Company"
        title="Clear specs. Clear prices. One specialist."
        intro="Buying oxygen or sleep equipment should feel simple. So we show you the facts, tell you the price, and stay with you from the first question to setup."
      />

      <StatRow
        items={[
          [String(PRODUCTS.length), "Devices and accessories"],
          [String(new Set(PRODUCTS.map((p) => p.brand)).size), "Manufacturers"],
          ["24 hr", "To ship, once verified"],
          ["1", "Specialist for your order"],
        ]}
      />

      <EditorialSection heading="The facts, up front">
        <p>
          Weight, battery life, flow settings and noise level: when the manufacturer publishes a
          figure and we have it, you see it on the product page. When we don&rsquo;t, we say so and
          your specialist confirms it before you order.
        </p>
        <p>
          FAA approval is marked model by model. If a product page doesn&rsquo;t say FAA
          travel-approved, ask us before you book a flight.
        </p>
      </EditorialSection>

      <EditorialSection heading="Honest labels">
        <p>
          Refurbished units say refurbished. Models the manufacturer no longer makes say
          discontinued. You always know exactly what you&rsquo;re choosing.
        </p>
      </EditorialSection>

      <EditorialSection heading="A real person">
        <p>
          One concierge specialist checks your prescription, answers your questions and helps with
          setup and travel after delivery.
        </p>
      </EditorialSection>

      <div className="px-8 py-16 text-center">
        <Link href="/why-cash-pay" className="cursor-pointer text-[13px] font-semibold text-link underline underline-offset-2 hover:no-underline">
          Read why we don&rsquo;t bill insurance →
        </Link>
      </div>
    </div>
  );
}
