"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const BiPAPDualPressure3D = dynamic(() => import("@/components/BiPAPDualPressure3D"), {
  ssr: false,
  loading: () => null,
});

export function BiPAPDualPressureShowcase() {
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
      aria-label="Diagram of BiPAP dual inhale/exhale pressure delivery — decorative, not required to understand this page."
      className="aspect-4/3 w-full overflow-hidden rounded-[.4rem]"
      style={{
        background: "radial-gradient(circle at 50% 42%, #16201d 0%, #050706 70%, #000000 100%)",
      }}
    >
      {shouldMount ? (
        <div aria-hidden="true">
          <BiPAPDualPressure3D paused={reduced} />
        </div>
      ) : (
        <div className="flex h-full items-center justify-center" aria-hidden="true">
          <div className="h-20 w-20 rounded-full bg-white/10" />
        </div>
      )}
    </div>
  );
}
