import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES, CATEGORIES, topicSlug } from "@/lib/journal";
import { ArticleGrid } from "@/components/ArticleGrid";

export const metadata: Metadata = {
  alternates: {
    canonical: "/journal",
    types: { "application/rss+xml": "/journal/rss.xml" },
  },
  title: "Oxygen, Sleep Apnea & Health Articles",
  description: "Plain-language articles on oxygen therapy, COPD, sleep apnea and CPAP, plus heart health, fitness and nutrition, from the CIRRUS team.",
};

export default function Page() {
  return (
    <div>
      <section className="border-b border-border px-8 py-20">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="font-mono text-[11px] tracking-[0.14em] text-accent-warm uppercase">Reading</p>
          <h1 className="font-display mt-4 text-[clamp(28px,4vw,42px)] font-semibold text-balance">
            Journal
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-[15px] leading-relaxed text-muted">
            {ARTICLES.length} articles on respiratory health, sleep, fitness, nutrition, and
            longevity — written for accuracy first, not search rankings. General information, not
            medical advice; talk to your physician about anything specific to your own care.
          </p>
        </div>
        <div className="mx-auto mt-8 flex max-w-[900px] flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/journal/topics/${topicSlug(c)}`}
              className="cursor-pointer rounded-full border border-border-strong px-3.5 py-1.5 text-[12px] font-medium text-muted transition-colors hover:border-accent hover:text-link"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {CATEGORIES.map((category) => {
        const articles = ARTICLES.filter((a) => a.category === category).sort((a, b) => b.date.localeCompare(a.date));
        if (articles.length === 0) return null;
        const anchor = topicSlug(category);

        return (
          <section key={category} id={anchor} className="scroll-mt-20 border-b border-border px-8 py-14">
            <div className="mx-auto max-w-[1160px]">
              <h2 className="font-display mb-7 text-[13px] font-semibold tracking-[0.08em] text-muted uppercase">
                {category}
              </h2>
              <ArticleGrid articles={articles.slice(0, 6)} />
              <Link
                href={`/journal/topics/${anchor}`}
                className="mt-7 inline-block cursor-pointer text-[13px] font-semibold text-link underline underline-offset-2 hover:no-underline"
              >
                All {articles.length} {category} articles →
              </Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}
