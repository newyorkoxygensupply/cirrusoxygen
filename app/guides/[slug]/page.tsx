import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fitTitle } from "@/lib/metadata";
import { GUIDES, getGuide, resolveGuideProducts } from "@/lib/guides";
import { formatPrice, getProduct, productAltText, productHref } from "@/lib/products";
import { ProductThumb } from "@/components/ProductThumb";
import { AutoLinkedBody } from "@/components/AutoLinkedBody";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd } from "@/lib/schema";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

// Without this, a slug outside generateStaticParams renders on-demand and a
// notFound() call there can get served as a cached 200 shell instead of a
// real 404 — this forces an immediate, uncached 404 for any unknown slug.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return {
    title: fitTitle(g.seoTitle ?? g.title),
    description: g.description ?? g.dek,
    alternates: { canonical: `/guides/${g.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return notFound();
  const products = resolveGuideProducts(guide);
  const crumbsLd = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Buying Guides", url: "/guides" },
    { name: guide.title, url: `/guides/${guide.slug}` },
  ]);
  // The guide's ranked product picks, exposed as an ItemList so the recommended
  // set is machine-readable — only the products that actually resolve to a real
  // catalog SKU are included.
  const listLd = itemListJsonLd(
    products
      .filter((x) => x.product)
      .map((x) => ({ name: x.product!.name, url: productHref(x.product!) }))
  );

  return (
    <div className="px-8 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd) }} />
      {products.some((x) => x.product) && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      )}
      <div className="mx-auto max-w-[760px]">
        <Link href="/guides" className="cursor-pointer text-[12px] font-semibold text-link underline underline-offset-2 hover:no-underline">
          ← Buying Guides
        </Link>
        <h1 className="font-display mt-5 text-[clamp(26px,3.6vw,38px)] font-semibold text-balance">
          {guide.title}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">{guide.dek}</p>
        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 text-[15px] leading-[1.75] text-muted">
          <AutoLinkedBody paragraphs={guide.intro} />
        </div>

        <div className="mt-10 flex flex-col gap-4">
          {products.map(({ product, note }) =>
            product ? (
              <Link
                key={product.slug}
                href={productHref(product)}
                className="group flex cursor-pointer flex-wrap items-center gap-x-5 gap-y-3 rounded-[.4rem] sm:flex-nowrap border border-border p-5 transition-colors hover:bg-surface-2"
              >
                <ProductThumb image={product.image} name={product.name} alt={productAltText(product)} className="h-16 w-16 shrink-0" sizes="64px" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.06em] text-muted-2 uppercase">{product.brand}</p>
                  <h2 className="text-[15px] font-semibold">{product.name}</h2>
                  <p className="mt-1 text-[13px] text-muted">{note}</p>
                </div>
                <p className="w-full shrink-0 pl-[84px] font-mono text-[15px] tabular-nums sm:w-auto sm:pl-0">
                  {product.price === null ? (
                    "Call for Pricing"
                  ) : (
                    <>
                      {product.compareAt && <span className="mr-1.5 text-[12px] text-muted-2 line-through">{formatPrice(product.compareAt)}</span>}
                      <span className={product.compareAt ? "text-accent-warm" : ""}>{formatPrice(product.price)}</span>
                    </>
                  )}
                </p>
              </Link>
            ) : null
          )}
        </div>

        {guide.table && (
          <section className="mt-12">
            <h2 className="font-display text-[20px] font-semibold text-balance">{guide.table.heading}</h2>
            <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={guide.table.heading}>
              <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
                <thead>
                  <tr>
                    <th scope="col" className="border-b border-border py-3 pr-4 font-semibold">Model</th>
                    {guide.table.columns.map(([label]) => (
                      <th key={label} scope="col" className="border-b border-border py-3 pr-4 font-semibold">{label}</th>
                    ))}
                    <th scope="col" className="border-b border-border py-3 text-right font-semibold">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {guide.table.slugs.map((s) => {
                    const p = getProduct(guide.table!.category, s);
                    if (!p) return null;
                    return (
                      <tr key={s}>
                        <th scope="row" className="border-b border-border py-3 pr-4 font-semibold">
                          <Link href={productHref(p)} className="cursor-pointer text-link underline underline-offset-2 hover:no-underline">{p.name}</Link>
                        </th>
                        {guide.table!.columns.map(([label, spec]) => (
                          <td key={label} className="border-b border-border py-3 pr-4 text-muted tabular-nums">
                            {p.specs?.find(([k]) => k === spec)?.[1] ?? "—"}
                          </td>
                        ))}
                        <td className="border-b border-border py-3 text-right whitespace-nowrap tabular-nums">
                          {p.price === null ? "Call" : formatPrice(p.price)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {guide.faqs && (
          <section className="mt-12">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(guide.faqs)) }} />
            <h2 className="font-display text-[20px] font-semibold text-balance">Common questions</h2>
            <dl className="mt-4 flex flex-col gap-6">
              {guide.faqs.map(([q, a]) => (
                <div key={q}>
                  <dt className="text-[15px] font-semibold">{q}</dt>
                  <dd className="mt-1.5 text-[15px] leading-[1.75] text-muted">{a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <p className="mt-10 border-t border-border pt-6 text-[14px] leading-relaxed text-muted">
          {guide.closing}
        </p>
      </div>
    </div>
  );
}
