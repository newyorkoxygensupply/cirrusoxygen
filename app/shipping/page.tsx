import type { Metadata } from "next";
import { EditorialHero, EditorialSection, StatRow } from "@/components/EditorialPage";
import { DispatchGraphic } from "@/components/EditorialGraphics";

export const metadata: Metadata = {
  alternates: { canonical: "/shipping" },
  title: "Next-Business-Day Shipping on Oxygen & CPAP Equipment",
  description: "Orders ship within 24 hours, once any prescription is verified, and arrive the next business day in all 50 states, including Alaska and Hawaii.",
};

export default function Page() {
  return (
    <div>
      <EditorialHero
        graphic={<DispatchGraphic />}
        eyebrow="Support"
        title="Shipping"
        intro="Every order ships in unmarked packaging with signature confirmation, once your prescription is verified."
      />

      <StatRow
        items={[
          ["24 hr", "To ship, once verified"],
          ["Next day", "Business-day delivery, all 50 states"],
          ["100%", "Signature required"],
          ["50 states", "Nationwide coverage"],
        ]}
      />

      <EditorialSection heading="Timeline">
        <p>
          Everything ships within 24 hours and arrives the next business day, in all 50 states. If your item needs a prescription, the clock starts once it&rsquo;s verified. Verification itself is typically finished within two hours during business
          hours (see{" "}
          <a href="/prescription" className="cursor-pointer text-link underline underline-offset-2 hover:no-underline">
            prescription verification
          </a>
          ).
        </p>
      </EditorialSection>

      <EditorialSection heading="Packaging & discretion">
        <p>
          All packaging ships unmarked — no manufacturer logos, no medical-supply branding on the
          exterior box. Need a hand setting up? Your concierge specialist is a call away.
        </p>
      </EditorialSection>

      <EditorialSection heading="Coverage">
        <p>
          We ship to all 50 states, and next-business-day delivery includes Alaska and Hawaii. US
          territories may see extended transit windows of 5–8 business days. International shipping is not currently available —
          contact concierge for guidance on traveling internationally with an existing unit.
        </p>
      </EditorialSection>
    </div>
  );
}
