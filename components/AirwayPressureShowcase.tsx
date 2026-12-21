"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { CpapPressureDiagram } from "@/components/PillarDiagrams";

const AirwayPressure3D = dynamic(() => import("@/components/AirwayPressure3D"), {
  ssr: false,
  loading: () => null,
});

export function AirwayPressureShowcase() {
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
    <div ref={ref}>
      {shouldMount ? (
        <div
          role="img"
          aria-label="Diagram of CPAP airway pressure delivery — decorative, not required to understand this page."
          className="aspect-4/3 w-full overflow-hidden rounded-[.4rem]"
          style={{
            background: "radial-gradient(circle at 50% 42%, #16201d 0%, #050706 70%, #000000 100%)",
          }}
        >
          <div aria-hidden="true">
            <AirwayPressure3D paused={reduced} />
          </div>
        </div>
      ) : (
        <CpapPressureDiagram />
      )}
    </div>
  );
}
