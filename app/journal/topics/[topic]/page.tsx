import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid } from "@/components/ArticleGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedLinks } from "@/components/RelatedLinks";
import { ARTICLES, CATEGORIES, topicSlug } from "@/lib/journal";
import { itemListJsonLd } from "@/lib/schema";

type Category = (typeof CATEGORIES)[number];

const TOPICS: Record<Category, { title: string; intro: string; shop?: { label: string; href: string }[] }> = {
  "Oxygen & Respiratory": {
    title: "Oxygen Therapy & Lung Health",
    intro: "How oxygen concentrators work, what they cost, how to travel with one, and how to live well with COPD and other lung conditions.",
    shop: [
      { label: "Portable concentrators", href: "/oxygen/portable" },
      { label: "Home concentrators", href: "/oxygen/stationary" },
      { label: "Complete oxygen guide", href: "/oxygen/guide" },
    ],
  },
  "Sleep Health": {
    title: "Sleep Apnea, CPAP & Better Sleep",
    intro: "Sleep apnea and CPAP therapy in plain words, from reading your AHI to finding a mask that fits, plus the research on sleeping better.",
    shop: [
      { label: "CPAP machines", href: "/sleep/cpap" },
      { label: "CPAP masks", href: "/sleep/accessories" },
      { label: "Complete CPAP guide", href: "/sleep/guide" },
    ],
  },
  "Fitness & Exercise": {
    title: "Fitness & Exercise",
    intro: "What the research says about strength, cardio, mobility and breathing exercises, including training with a chronic condition.",
  },
  Nutrition: {
    title: "Nutrition",
    intro: "Food, supplements and hydration, with a clear line between strong evidence and marketing.",
  },
  "Heart Health": {
    title: "Heart Health",
    intro: "Blood pressure, cholesterol, heart rhythm and heart failure, explained without jargon.",
  },
  "Weight Management": {
    title: "Weight Management",
    intro: "GLP-1 medicines, metabolism and lasting weight loss, and what the studies do and don't show.",
  },
  "Health Technology": {
    title: "Health Technology",
    intro: "Wearables, home monitors, telehealth and AI in medicine: what they measure, and how far to trust them.",
  },
  "Cancer Screening & Prevention": {
    title: "Cancer Screening & Prevention",
    intro: "Which screening tests exist, who they are for, and the questions to bring to your doctor.",
  },
  Longevity: {
    title: "Longevity & Healthy Aging",
    intro: "The habits, tests and treatments linked to a longer, healthier life, and how good the evidence is.",
  },
  "Caregiving & Chronic Illness": {
    title: "Caregiving & Chronic Illness",
    intro: "Practical help for patients and family caregivers, from equipment and insurance to rest and support.",
  },
  "Clinical & Institutional": {
    title: "Ventilators & Clinical Equipment",
    intro: "Ventilation modes, ICU equipment and buying decisions, for clinicians and equipment teams.",
    shop: [
      { label: "Ventilators", href: "/ventilators" },
      { label: "Ventilator guide", href: "/ventilators/guide" },
    ],
  },
};

const categoryFor = (topic: string) => CATEGORIES.find((c) => topicSlug(c) === topic);

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ topic: topicSlug(c) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const category = categoryFor((await params).topic);
  if (!category) return {};
  const { title, intro } = TOPICS[category];
  return {
    title: `${title}: Articles`,
    description: intro,
    alternates: { canonical: `/journal/topics/${topicSlug(category)}` },
  };
}

export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const category = categoryFor((await params).topic);
  if (!category) return notFound();
  const { title, intro, shop } = TOPICS[category];
  const articles = ARTICLES.filter((a) => a.category === category).sort((a, b) => b.date.localeCompare(a.date));
  const listLd = itemListJsonLd(articles.map((a) => ({ name: a.title, url: `/journal/${a.slug}` })));

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Journal", url: "/journal" },
          { name: category, url: `/journal/topics/${topicSlug(category)}` },
        ]}
      />
      <section className="border-b border-border px-8 py-20">
        <div className="mx-auto max-w-[720px] text-center">
          <h1 className="font-display text-[clamp(28px,4vw,42px)] font-semibold text-balance">{title}</h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-[15px] leading-relaxed text-muted">{intro}</p>
        </div>
      </section>
      <section className="px-8 py-14">
        <div className="mx-auto max-w-[1160px]">
          <h2 className="sr-only">All {articles.length} articles</h2>
          <ArticleGrid articles={articles} />
        </div>
      </section>
      {shop && <RelatedLinks title="Shop and learn" links={shop} />}
    </div>
  );
}
