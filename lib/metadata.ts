import type { Metadata } from "next";
import { formatPrice, productHref, shipsEmpty, type Category, type Product } from "./products";

/** Shorten to a whole word (or sentence) within the length Google shows. */
export function metaDescription(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (sentence >= 90) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "")}…`;
}

/** What people call the thing in a search box, for names that don't say it. */
const TITLE_NOUN: Partial<Record<Category, { short: string; test: RegExp }>> = {
  "oxygen-portable": { short: "Portable Oxygen Concentrator", test: /concentrator/i },
  "oxygen-stationary": { short: "Home Oxygen Concentrator", test: /concentrator/i },
  "sleep-cpap": { short: "CPAP Machine", test: /cpap/i },
  "sleep-travel": { short: "Travel CPAP", test: /cpap/i },
  "sleep-bipap": { short: "BiPAP Machine", test: /bipap|bilevel/i },
  ventilator: { short: "Ventilator", test: /ventilator/i },
};
// Life-support ventilators that sit in the BiPAP category.
const VENTILATOR_SLUGS = new Set(["resmed-astral-150", "resmed-astral-100"]);

const SUFFIX = " | CIRRUS".length;

/** Adds " | CIRRUS" only when the whole title still fits in a search result. */
export function fitTitle(title: string): string | { absolute: string } {
  return title.length + SUFFIX > 60 ? { absolute: title } : title;
}

export function productTitle(p: Product): string {
  const name = p.name.replace(/ - (Weekly|Monthly) Rental$/, " $1 Rental");
  const noun = VENTILATOR_SLUGS.has(p.slug) ? "Ventilator" : TITLE_NOUN[p.category]?.short;
  const needsNoun = noun && !TITLE_NOUN[p.category]!.test.test(name);
  const price = p.price !== null ? ` — ${formatPrice(p.price)}` : "";
  // Fullest version that fits in the ~60 characters Google displays.
  const options = [
    ...(needsNoun ? [`${name} ${noun}${price}`, `${name} ${noun}`] : []),
    `${name}${price}`,
  ];
  return options.find((t) => t.length + SUFFIX <= 62) ?? name;
}

export function productDescription(p: Product): string {
  // The two specs buyers compare first, so no two products read alike.
  const wanted = ["Weight", "Flow Settings", "Flow Rate", "Continuous Flow", "Battery Life", "Pressure Range"];
  const specs = (p.specs ?? [])
    .filter(([k]) => wanted.includes(k))
    .slice(0, 2)
    .map(([k, v]) => `${k.toLowerCase()} ${v.split(" (")[0]}`)
    .join(", ");
  const parts = [
    `${p.name}${p.price !== null ? `, ${formatPrice(p.price)}` : ""}${specs ? `: ${specs}` : ""}.`,
    p.faaApproved ? "FAA-approved for air travel." : "",
    "Ships within 24 hours, delivered next business day.",
    p.rxRequired ? "Prescription required, no insurance needed." : shipsEmpty(p) ? "Ships empty, no prescription needed." : "No prescription needed.",
  ].filter(Boolean);
  // Keep whole sentences only; drop from the end until it fits.
  let out = "";
  for (const part of parts) {
    if (`${out} ${part}`.trim().length > 160) break;
    out = `${out} ${part}`.trim();
  }
  return out || metaDescription(parts[0]);
}

// One source of truth for every product [slug] page's <head>: title,
// description, self-canonical, and OpenGraph/Twitter cards. Centralizing this
// means all 9 product routes get identical, complete social metadata — and a
// real product image on the card whenever one exists (never a placeholder).
export function productMetadata(p: Product): Metadata {
  const url = productHref(p);
  const title = productTitle(p);
  const description = productDescription(p);
  const images = p.image ? [{ url: p.image, alt: `${p.name} — ${p.brand}` }] : [{ url: "/opengraph-image", alt: "CIRRUS" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}
