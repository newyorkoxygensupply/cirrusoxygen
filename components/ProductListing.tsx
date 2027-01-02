import Link from "next/link";
import { formatPrice, productAltText, productHref, productsByBase, type Product } from "@/lib/products";
import { pitchFor, priceFrom } from "@/lib/pitch";
import { ProductThumb } from "@/components/ProductThumb";
import { SpecComparisonTable } from "@/components/SpecComparisonTable";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Tilt } from "@/components/Tilt";
import { RelatedLinks } from "@/components/RelatedLinks";
import { listingCrumbs } from "@/lib/breadcrumbs";
import { itemListJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

/** Focused pages under each category, linked from the category itself. */
const NARROW: Record<string, { label: string; href: string }[]> = {
  "/oxygen/portable": [
    { label: "How to choose, in full", href: "/oxygen/guide" },
    { label: "Lightest portables", href: "/guides/best-lightweight-portable-oxygen-concentrator-daily-carry" },
    { label: "Continuous flow portables", href: "/oxygen/continuous-flow-portable" },
    { label: "Refurbished units", href: "/oxygen/refurbished" },
    { label: "Rent a concentrator", href: "/rentals/oxygen-concentrators" },
    { label: "Best for air travel", href: "/guides/best-portable-oxygen-concentrator-for-air-travel" },
    { label: "What they cost", href: "/journal/portable-oxygen-concentrator-cost-price-ranges" },
  ],
  "/oxygen/stationary": [
    { label: "How to choose, in full", href: "/oxygen/guide" },
    { label: "Portable or home?", href: "/journal/portable-vs-home-oxygen-concentrator" },
    { label: "10 liter concentrators", href: "/oxygen/10-liter-concentrators" },
    { label: "Refurbished units", href: "/oxygen/refurbished" },
    { label: "Rent a concentrator", href: "/rentals/oxygen-concentrators" },
    { label: "Best for home use", href: "/guides/best-stationary-oxygen-concentrator-for-home-use" },
  ],
  "/sleep/cpap": [
    { label: "How to choose, in full", href: "/sleep/guide" },
    { label: "Travel CPAP", href: "/sleep/travel-cpap" },
    { label: "CPAP masks", href: "/sleep/accessories" },
    { label: "Rent a CPAP", href: "/rentals/cpap-bipap" },
    { label: "What a CPAP costs", href: "/journal/cpap-machine-cost-price-ranges" },
    { label: "CPAP without insurance", href: "/journal/cpap-without-insurance-self-pay" },
  ],
  "/sleep/bipap-apap": [
    { label: "How to choose, in full", href: "/sleep/guide" },
    { label: "CPAP, APAP or BiPAP?", href: "/journal/cpap-vs-bipap-vs-apap-which-machine" },
    { label: "Rent a BiPAP", href: "/rentals/cpap-bipap" },
    { label: "Best BiPAP for complex sleep apnea", href: "/guides/best-bipap-for-complex-or-central-sleep-apnea" },
  ],
};

export function ProductListing({
  eyebrow,
  title,
  headline,
  intro,
  base,
  pillar,
  science,
  products: subset,
  sections,
  faqs,
  related,
}: {
  eyebrow: string;
  title: string;
  /** The large selling line under the category name. */
  headline: string;
  intro: string;
  base: string;
  /** Optional link to the section's pillar guide, shown under the intro. */
  pillar?: { label: string; href: string };
  /** Optional hero-adjacent "how it works" sections — real mechanism, not marketing. */
  science?: {
    eyebrow: string;
    heading: string;
    body: React.ReactNode;
    visual: React.ReactNode;
    imageSide?: "left" | "right";
  }[];
  /** A hand-picked slice of the catalog, for focused pages such as refurbished units. */
  products?: Product[];
  /** Buying advice shown under the products. */
  sections?: { heading: string; body: React.ReactNode }[];
  faqs?: [string, string][];
  related?: { label: string; href: string }[];
}) {
  const products = subset ?? productsByBase(base);
  const listLd = itemListJsonLd(products.map((p) => ({ name: p.name, url: productHref(p) })));
  const from = priceFrom(products);
  const crumbs = listingCrumbs(base, title);
  const crumbsLd = breadcrumbJsonLd(crumbs);

  return (
    <div>
      {products.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd) }} />
      <Breadcrumbs crumbs={crumbs} />
      <section className="border-b border-border px-8 py-20">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="font-mono text-[11px] tracking-[0.14em] text-accent-warm uppercase">{eyebrow}</p>
          <h1 className="mt-4">
            <span className="block text-[17px] font-semibold tracking-normal text-muted">{title}</span>{" "}
            <span className="font-display mt-2 block text-[clamp(32px,5vw,56px)] leading-[1.05] font-semibold text-balance">
              {headline}
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-[15px] leading-relaxed text-muted">{intro}</p>
          {from && <p className="mt-4 text-[15px] font-semibold">From {from}</p>}
          {pillar && (
            <Link
              href={pillar.href}
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-strong px-5 py-2 text-[13px] font-semibold transition-colors hover:border-accent hover:text-link"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" className="text-link">
                <path d="M4 19V6a2 2 0 0 1 2-2h13v13H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {pillar.label}
            </Link>
          )}
        </div>
      </section>

      {science?.map((s, i) => (
        <section key={s.heading} className="border-b border-border px-8 py-24">
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-14 sm:grid-cols-2 sm:gap-20">
            <div data-reveal className={s.imageSide === "left" ? "order-2 sm:order-2" : "order-2 sm:order-1"}>
              <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">{s.eyebrow}</p>
              <h2 className="font-display mt-2 text-[clamp(24px,3vw,36px)] font-semibold text-balance">
                {s.heading}
              </h2>
              <div className="mt-4 max-w-[46ch] text-[15px] text-muted">{s.body}</div>
            </div>
            <div
              data-reveal
              className={`flex justify-center ${s.imageSide === "left" ? "order-1 sm:order-1" : "order-1 sm:order-2"}`}
              style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
            >
              {s.visual}
            </div>
          </div>
        </section>
      ))}

      <section className="px-8 py-16">
        <div className="mx-auto max-w-[1240px]">
          {products.length > 0 ? (
            <div className="grid grid-cols-1 card-grid gap-3 sm:grid-cols-3">
              {products.map((p) => (
                <Tilt key={p.slug}>
                  <Link
                    href={productHref(p)}
                    className="group relative flex h-full cursor-pointer flex-col bg-surface p-7 transition-colors hover:bg-surface-2"
                  >
                    {p.badge && (
                      <span
                        className={`absolute top-4 right-4 z-10 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase ${
                          p.badge === "Discontinued"
                            ? "border-border-strong bg-surface text-muted"
                            : "border-accent-warm/40 bg-accent-warm/10 text-accent-warm"
                        }`}
                      >
                        {p.badge}
                      </span>
                    )}
                    <ProductThumb image={p.image} name={p.name} alt={productAltText(p)} className="mb-5 h-40 w-full" />
                    <p className="font-mono text-[10px] tracking-[0.06em] text-muted-2 uppercase">{p.brand}</p>
                    <h2 className="mt-1 text-[15px] font-semibold">{p.name}</h2>
                    <p className="mt-1.5 text-[13px] leading-snug text-muted">{pitchFor(p)?.headline ?? p.spec}</p>
                    {p.spec && <p className="mt-1.5 font-mono text-[12px] text-muted">{p.spec}</p>}
                    <p className="mt-4 font-mono text-[16px] tabular-nums">
                      {p.price === null ? (
                        "Call for Pricing"
                      ) : (
                        <>
                          {p.compareAt && <span className="mr-1.5 text-[13px] text-muted-2 line-through">{formatPrice(p.compareAt)}</span>}
                          <span className={p.compareAt ? "text-accent-warm" : ""}>{formatPrice(p.price)}</span>
                        </>
                      )}
                    </p>
                  </Link>
                </Tilt>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-[480px] rounded-[.4rem] border border-dashed border-border-strong px-8 py-16 text-center">
              <p className="text-[14px] text-muted">
                This line is being fitted for the catalog now. In the meantime, our concierge team
                can source a matching prescription order directly.
              </p>
              <Link
                href="/concierge"
                className="mt-5 inline-block cursor-pointer text-[13px] font-semibold text-link underline underline-offset-2 hover:no-underline"
              >
                Talk to Concierge →
              </Link>
            </div>
          )}
        </div>
      </section>

      <SpecComparisonTable products={products} />

      {sections && (
        <section className="border-t border-border px-8 py-16">
          <div className="mx-auto max-w-[720px]">
            {sections.map((s) => (
              <div key={s.heading} className="mb-10 last:mb-0">
                <h2 className="font-display text-[clamp(20px,2.4vw,28px)] font-semibold text-balance">{s.heading}</h2>
                <div className="mt-3 flex flex-col gap-3 text-[15px] leading-relaxed text-muted">{s.body}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {faqs && (
        <section className="border-t border-border bg-surface-2 px-8 py-16">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
          <div className="mx-auto max-w-[720px]">
            <h2 className="font-display mb-6 text-[clamp(20px,2.4vw,28px)] font-semibold">Common questions</h2>
            <div className="divide-y divide-border border-t border-b border-border">
              {faqs.map(([q, a]) => (
                <div key={q} className="py-5">
                  <h3 className="text-[15px] font-semibold">{q}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <RelatedLinks title="Keep looking" links={related ?? NARROW[base] ?? []} />
    </div>
  );
}
