import Link from "next/link";
import type { Article } from "@/lib/journal";
import { ArticleCover } from "@/components/ArticleCover";
import { Tilt } from "@/components/Tilt";

export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <Tilt key={a.slug} className="overflow-hidden rounded-[.4rem]">
          <Link
            href={`/journal/${a.slug}`}
            className="group flex h-full cursor-pointer flex-col border border-border transition-colors hover:bg-surface-2"
          >
            <ArticleCover
              slug={a.slug}
              title={a.title}
              category={a.category}
              className="h-36 w-full"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-[10px] text-muted-2">
                {new Date(a.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                <span className="mx-1.5">·</span>
                {a.readTime} read
              </p>
              <h3 className="font-display mt-2 text-[16px] font-semibold text-balance">
                {a.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-[13px] text-muted">{a.dek}</p>
            </div>
          </Link>
        </Tilt>
      ))}
    </div>
  );
}
