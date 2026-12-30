import Link from "next/link";
import { PRODUCTS, formatPrice, productHref, type Category } from "@/lib/products";

const TABLES: Record<string, { title: string; categories: Category[] }> = {
  "portable-oxygen-concentrator-cost-price-ranges": {
    title: "Current oxygen concentrator prices",
    categories: ["oxygen-portable", "oxygen-stationary"],
  },
  "cpap-machine-cost-price-ranges": {
    title: "Current CPAP and BiPAP machine prices",
    categories: ["sleep-cpap", "sleep-travel", "sleep-bipap"],
  },
};

/** Price table for the articles about cost, read from the live catalog so the
 *  figures always match the product pages. */
export function LivePrices({ slug }: { slug: string }) {
  const table = TABLES[slug];
  if (!table) return null;
  const rows = PRODUCTS.filter((p) => table.categories.includes(p.category) && p.price !== null).sort(
    (a, b) => a.price! - b.price!
  );
  return (
    <section className="mt-12">
      <h2 className="font-display text-[20px] font-semibold">{table.title}</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-[14px]">
          <thead>
            <tr className="border-b border-border-strong text-left text-[12px] text-muted-2">
              <th scope="col" className="py-2.5 pr-4 font-medium">Model</th>
              <th scope="col" className="py-2.5 pr-4 font-medium">Condition</th>
              <th scope="col" className="py-2.5 text-right font-medium">Price</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.slug} className="border-b border-border">
                <td className="py-2.5 pr-4">
                  <Link href={productHref(p)} className="cursor-pointer font-medium hover:text-link">
                    {p.name.replace(/^Refurbished /, "")}
                  </Link>
                </td>
                <td className="py-2.5 pr-4 text-muted">
                  {p.badge === "Refurbished" ? "Refurbished" : p.badge === "Discontinued" ? "New, discontinued" : "New"}
                </td>
                <td className="py-2.5 text-right tabular-nums">{formatPrice(p.price!)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12px] text-muted-2">Models priced by phone are not listed.</p>
    </section>
  );
}

/** Noise ratings read from the catalog, for the article about how loud these machines are. */
export function NoiseTable({ slug }: { slug: string }) {
  if (slug !== "how-loud-oxygen-concentrator-noise-levels") return null;
  const rows = PRODUCTS.filter((p) => ["oxygen-portable", "oxygen-stationary"].includes(p.category) && p.badge !== "Refurbished")
    .flatMap((p) => {
      const noise = p.specs?.find(([k]) => k === "Noise Level")?.[1];
      const level = noise ? parseFloat(noise.replace(/^\D+/, "")) : NaN;
      return noise && level ? [{ p, noise, level }] : [];
    })
    .sort((a, b) => a.level - b.level);
  return (
    <section className="mt-12">
      <h2 className="font-display text-[20px] font-semibold">Noise levels by model, quietest first</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-[14px]">
          <thead>
            <tr className="border-b border-border-strong text-left text-[12px] text-muted-2">
              <th scope="col" className="py-2.5 pr-4 font-medium">Model</th>
              <th scope="col" className="py-2.5 pr-4 font-medium">Type</th>
              <th scope="col" className="py-2.5 text-right font-medium">Rated noise</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ p, noise }) => (
              <tr key={p.slug} className="border-b border-border">
                <td className="py-2.5 pr-4">
                  <Link href={productHref(p)} className="cursor-pointer font-medium hover:text-link">
                    {p.name}
                  </Link>
                </td>
                <td className="py-2.5 pr-4 text-muted">{p.category === "oxygen-portable" ? "Portable" : "Home"}</td>
                <td className="py-2.5 text-right tabular-nums">{noise}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12px] text-muted-2">
        Manufacturers measure at different settings and distances, so treat small differences as a tie.
      </p>
    </section>
  );
}
