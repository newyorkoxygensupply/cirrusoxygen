import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/ProductListing";
import { BIPAP_FAQS } from "@/lib/buying-facts";
import { BiPAPDualPressureShowcase } from "@/components/BiPAPDualPressureShowcase";

export const metadata: Metadata = {
  alternates: { canonical: "/sleep/bipap-apap" },
  title: "BiPAP Machines for Sale: ResMed, Philips & More",
  description: "BiPAP, VPAP and ASV machines from ResMed, Philips and Drive DeVilbiss. One self-pay price, no insurance needed. Delivered the next business day.",
};

export default function Page() {
  return (
    <ProductListing
      eyebrow="Sleep"
      title="BiPAP & APAP Systems"
      headline="Easy in. Easier out."
      intro="More support when you inhale, less when you exhale. Advanced bilevel systems for prescriptions that standard CPAP can’t cover."
      base="/sleep/bipap-apap"
      science={[
        {
          eyebrow: "Two pressures, not one",
          heading: "Easier out than in.",
          imageSide: "right",
          visual: <BiPAPDualPressureShowcase />,
          body: (
            <>
              <p>
                A CPAP holds one constant pressure through the whole breath. BiPAP steps between
                two — a higher IPAP to keep the airway open on the inhale, a lower EPAP that eases
                off the moment you exhale, which is what makes it tolerable for prescriptions a
                single fixed pressure can&rsquo;t cover comfortably.
              </p>
              <p className="mt-3 text-[13px] text-muted-2">
                How to tell which machine class you actually need, in{" "}
                <Link href="/journal/cpap-vs-bipap-vs-apap-which-machine" className="text-link underline underline-offset-2 hover:no-underline">
                  CPAP vs. BiPAP vs. APAP
                </Link>
                .
              </p>
            </>
          ),
        },
      ]}
      faqs={BIPAP_FAQS}
    />
  );
}
