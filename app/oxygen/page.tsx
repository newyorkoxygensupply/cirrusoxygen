import type { Metadata } from "next";
import Link from "next/link";
import { BuyingDetails } from "@/components/BuyingDetails";
import { CategoryHub } from "@/components/CategoryHub";
import { formatPrice, productHref, getProduct } from "@/lib/products";
import { pitchFor } from "@/lib/pitch";
import { OXYGEN_FAQS, OXYGEN_ROWS } from "@/lib/buying-facts";

const LINK = "cursor-pointer text-link underline underline-offset-2 hover:no-underline";

export const metadata: Metadata = {
  alternates: { canonical: "/oxygen" },
  title: "Oxygen Concentrators: Portable & Home, With Prices",
  description:
    "Portable oxygen concentrators from 2.8 lbs and home units up to 10 LPM, from Inogen, Caire, ResMed and more. One clear self-pay price.",
};

const rove6 = getProduct("oxygen-portable", "inogen-rove-6")!;
const freestyle = getProduct("oxygen-portable", "caire-freestyle-comfort")!;
const companion5 = getProduct("oxygen-stationary", "caire-companion-5")!;

export default function OxygenPage() {
  return (
    <>
    <CategoryHub
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Oxygen", url: "/oxygen" },
      ]}
      pillar={{ label: "New to concentrators? Read the complete guide", href: "/oxygen/guide" }}
      eyebrow="Oxygen Therapy"
      name="Oxygen Concentrators"
      title="Oxygen that goes where you go."
      intro="Portables from 2.8 pounds, with up to 16 hours of battery. Home units with up to 10 liters a minute. All with one clear price and one specialist by your side."
      subLinks={[
        { label: "Portable Concentrators", href: "/oxygen/portable", desc: "From 2.8 pounds. Up to 16 hours on battery." },
        { label: "Stationary Concentrators", href: "/oxygen/stationary", desc: "Steady, continuous flow up to 10 LPM." },
        { label: "Tanks & Cylinders", href: "/oxygen/tanks", desc: "Ready when the power isn’t." },
      ]}
      products={[
        { name: rove6.name, spec: pitchFor(rove6)!.headline, price: "Call for Pricing", href: productHref(rove6) },
        { name: freestyle.name, spec: pitchFor(freestyle)!.headline, price: formatPrice(freestyle.price!), href: productHref(freestyle) },
        { name: companion5.name, spec: pitchFor(companion5)!.headline, price: formatPrice(companion5.price!), href: productHref(companion5) },
      ]}
    />
      <BuyingDetails
        heading="Oxygen concentrator prices, by type"
        intro="The type of oxygen you are prescribed, and how much of it, drives the price more than the brand does."
        rows={OXYGEN_ROWS}
        faqs={OXYGEN_FAQS}
        advice={[
          {
            heading: "How to choose an oxygen concentrator",
            body: (
              <>
                <p>
                  Start with your prescription. It names a flow and a type of delivery, and both narrow the choice. If it
                  says continuous flow, most small portables are out. If it gives a pulse setting, check that the model
                  reaches it.
                </p>
                <p>
                  Next, think about where you will use it. For sleep and long days at home, pick a{" "}
                  <Link href="/oxygen/stationary" className={LINK}>home concentrator</Link>. For getting out, compare{" "}
                  <Link href="/oxygen/portable" className={LINK}>portable concentrators</Link> by weight and by battery life at
                  your own setting. Flying soon? See our picks{" "}
                  <Link href="/guides/best-portable-oxygen-concentrator-for-air-travel" className={LINK}>for air travel</Link>.
                </p>
              </>
            ),
          },
          {
            heading: "Shop by brand",
            body: (
              <p>
                <Link href="/brands/inogen" className={LINK}>Inogen</Link> and <Link href="/brands/oxygo" className={LINK}>OxyGo</Link>{" "}
                make the lightest portables we carry. <Link href="/brands/caire" className={LINK}>Caire</Link> covers portables,
                continuous flow and home units. <Link href="/brands/drive-devilbiss" className={LINK}>Drive DeVilbiss</Link>,{" "}
                <Link href="/brands/invacare" className={LINK}>Invacare</Link> and{" "}
                <Link href="/brands/philips-respironics" className={LINK}>Philips Respironics</Link> are best known for home
                concentrators.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
