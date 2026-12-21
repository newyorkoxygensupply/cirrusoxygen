import type { Metadata } from "next";
import { CategoryHub } from "@/components/CategoryHub";
import { formatPrice, productHref, getProduct } from "@/lib/products";
import { pitchFor } from "@/lib/pitch";

export const metadata: Metadata = {
  alternates: { canonical: "/oxygen" },
  title: "Portable & Stationary Oxygen Concentrators",
  description:
    "Portable oxygen concentrators from 2.8 lbs and home units up to 10 LPM, from Inogen, Caire, ResMed and more. One clear self-pay price.",
};

const rove6 = getProduct("oxygen-portable", "inogen-rove-6")!;
const freestyle = getProduct("oxygen-portable", "caire-freestyle-comfort")!;
const companion5 = getProduct("oxygen-stationary", "caire-companion-5")!;

export default function OxygenPage() {
  return (
    <CategoryHub
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Oxygen", url: "/oxygen" },
      ]}
      pillar={{ label: "New to concentrators? Read the complete guide", href: "/oxygen/guide" }}
      eyebrow="Oxygen Therapy"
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
  );
}
