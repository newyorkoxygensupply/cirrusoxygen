import { RelatedLinks } from "@/components/RelatedLinks";
import { COMPARISONS } from "@/lib/comparisons";
import { GUIDES } from "@/lib/guides";
import { SpecComparisonTable } from "@/components/SpecComparisonTable";
import { CATEGORY_META, PRODUCTS, comparableProducts, RENTAL_PURCHASE_EQUIVALENT, productHref, type Product } from "@/lib/products";

const BRAND_PAGES: Record<string, string> = {
  Inogen: "/brands/inogen",
  ResMed: "/brands/resmed",
  "Philips Respironics": "/brands/philips-respironics",
  Philips: "/brands/philips-respironics",
  Caire: "/brands/caire",
  OxyGo: "/brands/oxygo",
  "Drive DeVilbiss": "/brands/drive-devilbiss",
  "Fisher & Paykel": "/brands/fisher-paykel",
  Invacare: "/brands/invacare",
  "Hamilton Medical": "/brands/hamilton-medical",
  Dräger: "/brands/drager",
};

/** Links from a product to its comparisons, guides, rental or purchase twin,
 *  refurbished twin, brand page and category. All read from the live data. */
export function ProductLinks({ product: p }: { product: Product }) {
  const links: { label: string; href: string }[] = [];
  const nameOf = (slug: string) => PRODUCTS.find((x) => x.slug === slug)?.name ?? slug;

  for (const c of COMPARISONS) {
    if (c.slugA === p.slug || c.slugB === p.slug) {
      links.push({ label: `${nameOf(c.slugA)} vs. ${nameOf(c.slugB)}`, href: `/compare/${c.slug}` });
    }
  }
  for (const g of GUIDES) {
    if (g.products.some((x) => x.slug === p.slug)) links.push({ label: g.title, href: `/guides/${g.slug}` });
  }
  const twins = PRODUCTS.filter(
    (x) =>
      RENTAL_PURCHASE_EQUIVALENT[x.slug] === p.slug ||
      RENTAL_PURCHASE_EQUIVALENT[p.slug] === x.slug ||
      x.slug === `refurbished-${p.slug}` ||
      p.slug === `refurbished-${x.slug}`
  );
  for (const t of twins) links.push({ label: t.name.replace(" - ", " "), href: productHref(t) });

  if (BRAND_PAGES[p.brand]) links.push({ label: `All ${p.brand}`, href: BRAND_PAGES[p.brand] });
  const { label, base } = CATEGORY_META[p.category];
  links.push({ label: `All ${label}`, href: base });

  // Weekly and monthly rentals share one spec sheet, so a table there would only repeat itself.
  const rental = p.category === "oxygen-rental" || p.category === "cpap-rental";

  return (
    <>
      {!rental && p.specs && <SpecComparisonTable products={[p, ...comparableProducts(p)]} title={`${p.name} vs. similar models`} />}
      <RelatedLinks title="Related pages" links={links} />
    </>
  );
}
