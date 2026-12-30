import { useId } from "react";

/**
 * The CIRRUS "Horizon" mark: a full disc (a breath of oxygen) crossed by two
 * cirrus wisps, in the same blue-to-orange spectrum as the home page headline.
 * Two cuts of the same drawing: below 32px the wisps are wider so they stay open.
 * The app icons and share images use the same drawing.
 */
const MARK_PATH =
  "M4 50C4 24.59 24.59 4 50 4C67.41 4 82.55 13.67 90.37 27.93C65.1 24.34 43.81 28.57 27 45.3C49.47 35.56 71.25 35.38 95.22 41.54C95.73 44.28 96 47.11 96 50C96 75.41 75.41 96 50 96C31.22 96 15.08 84.75 7.93 68.62C32.6 60.14 54.78 59.46 75 63.1C55.51 50.64 30.99 48.67 4.48 56.7C4.17 54.51 4 52.27 4 50Z";
const MARK_PATH_SMALL =
  "M4 50C4 24.59 24.59 4 50 4C66.56 4 81.07 12.75 89.17 25.87C64.43 22.86 43.54 28.02 27 45.9C49.57 36.62 71.43 36.71 95.52 43.35C95.84 45.52 96 47.74 96 50C96 75.41 75.41 96 50 96C31.79 96 16.06 85.42 8.6 70.07C33 61.42 54.96 60.5 75 63.3C55.46 49.62 30.86 47.35 4.27 55.01C4.09 53.37 4 51.69 4 50Z";

/** LogoMark for `ImageResponse` share images, which can't read CSS variables. */
export function ShareImageMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="4 4 92 92">
      <defs>
        <linearGradient id="spectrum" gradientUnits="userSpaceOnUse" x1="14" y1="20" x2="86" y2="82">
          <stop offset="0" stopColor="#2997ff" />
          <stop offset=".4" stopColor="#bf5af2" />
          <stop offset=".7" stopColor="#ff375f" />
          <stop offset="1" stopColor="#ff9f0a" />
        </linearGradient>
      </defs>
      <path d={MARK_PATH} fill="url(#spectrum)" />
    </svg>
  );
}

export function LogoMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  // Each copy needs its own gradient id: header and footer both draw the mark.
  const gradientId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="4 4 92 92"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="14" y1="20" x2="86" y2="82">
          <stop stopColor="var(--pop-blue)" />
          <stop offset=".4" stopColor="var(--pop-violet)" />
          <stop offset=".7" stopColor="var(--pop-pink)" />
          <stop offset="1" stopColor="var(--pop-orange)" />
        </linearGradient>
      </defs>
      <path d={size < 32 ? MARK_PATH_SMALL : MARK_PATH} fill={`url(#${gradientId})`} />
    </svg>
  );
}

/**
 * The 404/error illustration: cirrus wisps like the two that cross LogoMark,
 * but drifted apart — scattered rather than swept together.
 * One idea, extended, instead of a generic broken-robot or torn-paper
 * cliché. Framed in the same "instrument dial" rings used for editorial
 * hero icons, so an error page still reads as part of one visual system.
 */
export function ScatteredWisps({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="58" stroke="var(--border-strong)" strokeWidth="1" />
      <circle cx="60" cy="60" r="40" stroke="var(--border-strong)" strokeWidth="1" />
      <path
        d="M22 34C34 24 50 22 66 30"
        stroke="var(--accent)"
        strokeWidth="4.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M70 58C80 50 92 50 100 58"
        stroke="var(--accent)"
        strokeWidth="3.6"
        strokeLinecap="round"
        opacity="0.55"
        transform="rotate(18 85 58)"
      />
      <path
        d="M18 82C28 76 42 76 52 84"
        stroke="var(--accent-warm)"
        strokeWidth="3"
        strokeLinecap="round"
        transform="rotate(-8 35 82)"
      />
    </svg>
  );
}

export function Logo({ className = "", iconSize = 24 }: { className?: string; iconSize?: number }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark size={iconSize} />
      <span className="font-display font-bold tracking-tight">CIRRUS</span>
    </span>
  );
}
