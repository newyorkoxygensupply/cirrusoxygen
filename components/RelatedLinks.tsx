import Link from "next/link";

/** A row of plain links to closely related pages. */
export function RelatedLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  if (links.length === 0) return null;
  return (
    <nav aria-label={title} className="border-t border-border px-8 py-14">
      <div className="mx-auto max-w-[1000px] text-center">
        <h2 className="font-display mb-6 text-[13px] font-semibold tracking-[0.08em] text-muted uppercase">{title}</h2>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-block cursor-pointer rounded-full border border-border-strong px-4 py-2 text-[13px] font-medium transition-colors hover:border-accent hover:text-link"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
