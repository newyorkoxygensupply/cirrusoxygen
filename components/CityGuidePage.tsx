import Link from "next/link";
import type { City } from "@/lib/cities";
import type { CityGuide } from "@/lib/city-guides";
import { DELIVERY_PROMISE } from "@/lib/cities";
import { formatPrice, productAltText, productHref, type Product } from "@/lib/products";
import { ProductThumb } from "@/components/ProductThumb";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

const LINK = "cursor-pointer text-link underline underline-offset-2 hover:no-underline";

/** City page for places with a hand-written guide: local content first, and only a
 * short shared block on how ordering works. */
export function CityGuidePage({
  city,
  guide,
  products,
  nearby,
}: {
  city: City;
  guide: CityGuide;
  products: Product[];
  nearby: City[];
}) {
  const name = guide.name ?? city.city;
  const crumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Areas Served", url: "/areas-served" },
    { name, url: `/areas-served/${city.slug}` },
  ]);
  const faq = faqJsonLd([[guide.question.q, guide.question.a]]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <div className="border-b border-border px-8 py-4">
        <p className="mx-auto max-w-[1240px] font-mono text-[11px] text-muted-2">
          <Link href="/" className="cursor-pointer hover:text-text">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/areas-served" className="cursor-pointer hover:text-text">Areas Served</Link>
          <span className="mx-2">/</span>
          <span className="text-text">{name}, {city.state}</span>
        </p>
      </div>

      <section className="border-b border-border px-8 py-16">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[13px] text-muted">{name}, {city.state}</p>
          <h1 className="font-display mt-3 text-[clamp(26px,4vw,40px)] font-semibold text-balance">{guide.headline}</h1>
          <p className="mt-5 text-[16px] leading-relaxed text-muted">{guide.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/oxygen" className="cursor-pointer rounded-[.4rem] bg-accent px-6 py-3 text-[13px] font-semibold text-accent-ink transition-opacity hover:opacity-80">
              Shop Oxygen
            </Link>
            <Link href="/sleep" className="cursor-pointer rounded-[.4rem] border border-border-strong px-6 py-3 text-[13px] font-semibold transition-colors hover:bg-surface-2">
              Shop CPAP
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border px-8 py-14">
        <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-10">
          {guide.sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-[22px] font-semibold text-balance">{s.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
          <div>
            <h2 className="font-display text-[22px] font-semibold text-balance">{guide.question.q}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{guide.question.a}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface-2 px-8 py-12">
        <dl className="mx-auto grid max-w-[760px] grid-cols-1 gap-6 text-[14px] sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Electric company</dt>
            <dd className="mt-1 text-muted">{guide.power}</dd>
          </div>
          <div>
            <dt className="font-semibold">{guide.airports.length > 1 ? "Airports" : "Airport"}</dt>
            {guide.airports.map((a) => (
              <dd key={a.code} className="mt-1 text-muted">
                {a.name} ({a.code}), {a.elevationFt.toLocaleString("en-US")} ft above sea level
              </dd>
            ))}
          </div>
        </dl>
      </section>

      <section className="border-b border-border px-8 py-14">
        <div className="mx-auto max-w-[1240px]">
          <h2 className="font-display mb-8 text-[22px] font-semibold">Equipment to compare</h2>
          <div className="grid grid-cols-1 card-grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <Link key={p.slug} href={productHref(p)} className="group flex cursor-pointer flex-col bg-surface p-6 transition-colors hover:bg-surface-2">
                <ProductThumb image={p.image} name={p.name} alt={productAltText(p)} className="mb-4 h-32 w-full" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                <h3 className="text-[13.5px] font-semibold">{p.name}</h3>
                <p className="mt-2 text-[14px] tabular-nums">{p.price === null ? "Call for Pricing" : formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 py-14">
        <div className="mx-auto max-w-[760px] text-[14px] leading-relaxed text-muted">
          <h2 className="font-display text-[22px] font-semibold text-text">Ordering from {name}</h2>
          <p className="mt-3">
            CIRRUS has no office in {name}. We ship to you within 24 hours of{" "}
            <Link href="/prescription" className={LINK}>verifying your prescription</Link>. {DELIVERY_PROMISE} Orders are
            self-pay, and a{" "}
            <Link href="/concierge" className={LINK}>concierge specialist</Link>{" "}
            can answer questions before you buy. This page is general
            information, so follow your doctor&rsquo;s advice and your device&rsquo;s manual.
          </p>
          {nearby.length > 0 && (
            <p className="mt-6">
              More in {city.state}:{" "}
              {nearby.map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && ", "}
                  <Link href={`/areas-served/${c.slug}`} className={LINK}>{c.city}</Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
