import type { Metadata } from "next";
import Link from "next/link";
import { BuyingDetails } from "@/components/BuyingDetails";
import { CategoryHub } from "@/components/CategoryHub";
import { formatPrice, productHref, getProduct } from "@/lib/products";
import { pitchFor } from "@/lib/pitch";
import { SLEEP_FAQS, SLEEP_ROWS } from "@/lib/buying-facts";

const LINK = "cursor-pointer text-link underline underline-offset-2 hover:no-underline";

export const metadata: Metadata = {
  alternates: { canonical: "/sleep" },
  title: "CPAP & BiPAP Machines for Sleep Apnea",
  description:
    "Compare CPAP, BiPAP and travel CPAP machines and masks from ResMed, Philips and Fisher & Paykel. Clear self-pay prices, no insurance needed.",
};

const airsense11 = getProduct("sleep-cpap", "resmed-airsense-11-autoset")!;
const aircurve10 = getProduct("sleep-bipap", "resmed-aircurve-10-vauto")!;
const airfitF30 = getProduct("sleep-mask", "resmed-airfit-f30")!;

export default function SleepPage() {
  return (
    <>
    <CategoryHub
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Sleep", url: "/sleep" },
      ]}
      pillar={{ label: "New to CPAP? Read the complete guide", href: "/sleep/guide" }}
      eyebrow="Sleep Apnea"
      name="CPAP & BiPAP Machines"
      title="Technology that adjusts to you."
      intro="Smart pressure. Quiet power. Masks as light as 45 grams. Build a setup that feels like yours, with ResMed, Philips Respironics and Fisher & Paykel."
      subLinks={[
        { label: "CPAP Machines", href: "/sleep/cpap", desc: "Smart, light, and small enough to travel." },
        { label: "BiPAP & VPAP", href: "/sleep/bipap-apap", desc: "Easy in. Easier out." },
        { label: "Masks & Cleaners", href: "/sleep/accessories", desc: "Full face, nasal or pillow. Find your fit." },
      ]}
      products={[
        { name: airsense11.name, spec: pitchFor(airsense11)!.headline, price: formatPrice(airsense11.price!), href: productHref(airsense11) },
        { name: aircurve10.name, spec: pitchFor(aircurve10)!.headline, price: formatPrice(aircurve10.price!), href: productHref(aircurve10) },
        { name: airfitF30.name, spec: pitchFor(airfitF30)!.headline, price: formatPrice(airfitF30.price!), href: productHref(airfitF30) },
      ]}
    />
      <BuyingDetails
        heading="CPAP and BiPAP prices, by type"
        intro="These are self-pay prices. What you see here is what you pay at checkout."
        rows={SLEEP_ROWS}
        faqs={SLEEP_FAQS}
        advice={[
          {
            heading: "How to choose a CPAP or BiPAP machine",
            body: (
              <>
                <p>
                  Your prescription lists the type of machine and the pressure. An auto-adjusting{" "}
                  <Link href="/sleep/cpap" className={LINK}>CPAP</Link> needs a range, a fixed CPAP needs one number, and a{" "}
                  <Link href="/sleep/bipap-apap" className={LINK}>BiPAP</Link> needs two. Not sure what yours means? Read{" "}
                  <Link href="/journal/cpap-vs-bipap-vs-apap-which-machine" className={LINK}>CPAP vs. APAP vs. BiPAP</Link>.
                </p>
                <p>
                  Then spend your time on the mask, because fit decides whether you keep using it. Compare{" "}
                  <Link href="/sleep/accessories" className={LINK}>full face, nasal and pillow masks</Link>. If you travel often,
                  a <Link href="/sleep/travel-cpap" className={LINK}>travel CPAP</Link> can be a useful second machine.
                </p>
              </>
            ),
          },
          {
            heading: "Shop by brand",
            body: (
              <p>
                <Link href="/brands/resmed" className={LINK}>ResMed</Link> makes the AirSense, AirCurve and AirMini machines and
                the AirFit masks. <Link href="/brands/fisher-paykel" className={LINK}>Fisher &amp; Paykel</Link> makes the SleepStyle
                and two of our masks. You will also find{" "}
                <Link href="/brands/philips-respironics" className={LINK}>Philips Respironics</Link> and{" "}
                <Link href="/brands/drive-devilbiss" className={LINK}>Drive DeVilbiss</Link>.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
