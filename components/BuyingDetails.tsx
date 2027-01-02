import Link from "next/link";
import { faqJsonLd } from "@/lib/schema";
import type { BuyingRow } from "@/lib/buying-facts";

const LINK = "cursor-pointer text-link underline underline-offset-2 hover:no-underline";

/** Price table, short buying advice and common questions for a section hub. */
export function BuyingDetails({
  heading,
  intro,
  rows,
  advice,
  faqs,
}: {
  heading: string;
  intro: string;
  rows: BuyingRow[];
  advice: { heading: string; body: React.ReactNode }[];
  faqs: [string, string][];
}) {
  return (
    <>
      <section className="border-t border-border px-8 py-16">
        <div className="mx-auto max-w-[860px]">
          <h2 className="font-display text-[clamp(20px,2.4vw,28px)] font-semibold text-balance">{heading}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{intro}</p>
          <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={heading}>
            <table className="w-full min-w-[640px] border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-border-strong text-left text-[12px] text-muted-2">
                  <th scope="col" className="py-2.5 pr-4 font-medium">Type</th>
                  <th scope="col" className="py-2.5 pr-4 font-medium">Price</th>
                  <th scope="col" className="py-2.5 font-medium">Models include</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.type} className="border-b border-border align-top">
                    <th scope="row" className="py-3 pr-4 text-left font-medium text-text">
                      <Link href={r.href} className={LINK}>{r.type}</Link>
                      <span className="mt-0.5 block text-[12px] font-normal text-muted-2">{r.use}</span>
                    </th>
                    <td className="py-3 pr-4 whitespace-nowrap text-text tabular-nums">{r.price}</td>
                    <td className="py-3 text-muted">
                      {r.models.map((m, i) => (
                        <span key={m.href}>
                          {i > 0 && ", "}
                          <Link href={m.href} className={LINK}>{m.name}</Link>
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12px] text-muted-2">Ranges cover models with a listed price. Some models are priced on request.</p>

          {advice.map((s) => (
            <div key={s.heading} className="mt-12">
              <h2 className="font-display text-[clamp(20px,2.4vw,28px)] font-semibold text-balance">{s.heading}</h2>
              <div className="mt-3 flex flex-col gap-3 text-[15px] leading-relaxed text-muted">{s.body}</div>
            </div>
          ))}
        </div>
      </section>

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
    </>
  );
}
