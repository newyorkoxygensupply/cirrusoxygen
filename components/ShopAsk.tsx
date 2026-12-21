"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const KINDS = [
  { label: "a portable concentrator", href: "/oxygen/portable", rentable: true },
  { label: "a home concentrator", href: "/oxygen/stationary", rentable: true },
  { label: "a CPAP machine", href: "/sleep/cpap", rentable: true },
  { label: "a BiPAP machine", href: "/sleep/bipap-apap", rentable: true },
  { label: "a mask or cleaner", href: "/sleep/accessories", rentable: false },
  { label: "oxygen tanks", href: "/oxygen/tanks", rentable: false },
  { label: "a ventilator", href: "/ventilators", rentable: false },
];

/** The hero request bar: pick a kind of equipment, buy or rent, and go there. */
export function ShopAsk() {
  const router = useRouter();
  const [kind, setKind] = useState(0);
  const [mode, setMode] = useState<"buy" | "rent">("buy");
  const { href, rentable } = KINDS[kind];

  return (
    <form
      className="cx-ask"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(mode === "rent" && rentable ? "/rentals" : href);
      }}
    >
      <span>I need</span>
      <select
        aria-label="Kind of equipment"
        value={kind}
        onChange={(e) => {
          const next = Number(e.target.value);
          setKind(next);
          if (!KINDS[next].rentable) setMode("buy");
        }}
      >
        {KINDS.map((k, i) => (
          <option key={k.href} value={i}>
            {k.label}
          </option>
        ))}
      </select>
      <select aria-label="Buy or rent" value={mode} onChange={(e) => setMode(e.target.value as "buy" | "rent")}>
        <option value="buy">to buy</option>
        <option value="rent" disabled={!rentable}>
          to rent
        </option>
      </select>
      <button type="submit" className="cursor-pointer">
        Show me
      </button>
    </form>
  );
}
