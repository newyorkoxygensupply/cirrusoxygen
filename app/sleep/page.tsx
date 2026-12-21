import type { Metadata } from "next";
import { CategoryHub } from "@/components/CategoryHub";
import { formatPrice, productHref, getProduct } from "@/lib/products";
import { pitchFor } from "@/lib/pitch";

export const metadata: Metadata = {
  alternates: { canonical: "/sleep" },
  title: "CPAP & BiPAP Machines for Sleep Apnea",
  description:
    "CPAP, BiPAP, and travel systems from ResMed, Philips, and Fisher & Paykel. Self-pay only.",
};

const airsense11 = getProduct("sleep-cpap", "resmed-airsense-11-autoset")!;
const aircurve10 = getProduct("sleep-bipap", "resmed-aircurve-10-vauto")!;
const airfitF30 = getProduct("sleep-mask", "resmed-airfit-f30")!;

export default function SleepPage() {
  return (
    <CategoryHub
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Sleep", url: "/sleep" },
      ]}
      pillar={{ label: "New to CPAP? Read the complete guide", href: "/sleep/guide" }}
      eyebrow="Sleep Apnea"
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
  );
}
