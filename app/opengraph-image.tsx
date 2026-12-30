import { ImageResponse } from "next/og";
import { ShareImageMark } from "@/components/Logo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(135deg, #000000 40%, #0a2f5c 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <ShareImageMark size={48} />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#f5f5f7" }}>
            CIRRUS
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#2997ff",
              fontWeight: 600,
            }}
          >
            Precision Respiratory Equipment
          </div>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 700, color: "#f5f5f7", lineHeight: 1.15, maxWidth: 980 }}>
            Aviation-Grade Oxygen & Sleep Apnea Systems
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a1a1a6", maxWidth: 820 }}>
            Self-pay only — no insurance, Medicaid, or Medicare. Prescription required.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
