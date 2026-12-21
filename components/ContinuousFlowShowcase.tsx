"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const ContinuousFlow3D = dynamic(() => import("@/components/ContinuousFlow3D"), {
  ssr: false,
  loading: () => null,
});

export function ContinuousFlowShowcase() {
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
      aria-label="Diagram of continuous-flow oxygen delivery — decorative, not required to understand this page."
      className="aspect-4/3 w-full overflow-hidden rounded-[.4rem]"
      style={{
        background: "radial-gradient(circle at 50% 42%, #16201d 0%, #050706 70%, #000000 100%)",
      }}
    >
      {shouldMount ? (
        <div aria-hidden="true">
          <ContinuousFlow3D paused={reduced} />
        </div>
      ) : (
        <div className="flex h-full items-center justify-center" aria-hidden="true">
          <div className="h-16 w-16 rounded-full bg-white/10" />
        </div>
      )}
    </div>
  );
}
