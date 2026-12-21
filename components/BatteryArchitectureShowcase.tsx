"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const BatteryArchitecture3D = dynamic(() => import("@/components/BatteryArchitecture3D"), {
  ssr: false,
  loading: () => null,
});

export function BatteryArchitectureShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0].isIntersecting) {
          setShouldMount(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Diagram of portable oxygen concentrator battery architecture — decorative, not required to understand this page."
      className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-full sm:aspect-4/3 sm:max-w-none sm:rounded-[.4rem]"
      style={{
        background: "radial-gradient(circle at 50% 42%, #232326 0%, #050706 70%, #000000 100%)",
      }}
    >
      {shouldMount ? (
        <div aria-hidden="true">
          <BatteryArchitecture3D paused={reduced} />
        </div>
      ) : (
        <div className="flex h-full items-center justify-center" aria-hidden="true">
          <div className="h-16 w-16 rounded-full bg-white/10" />
        </div>
      )}
    </div>
  );
}
