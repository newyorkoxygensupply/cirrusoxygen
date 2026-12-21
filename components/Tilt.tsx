import type { ReactNode } from "react";

/**
 * Card wrapper used by every product and stat grid. Cards sit flat, matching
 * MegaMed: the hairline border and hover state come from `.card-grid` in
 * globals.css. It fills its grid cell so cards in a row share one height.
 */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`h-full ${className}`}>{children}</div>;
}
