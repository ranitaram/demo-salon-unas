import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.tagline}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #2E1F5E 0%, #3a2468 55%, #1c1436 100%)",
          color: "#F6F2FC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#F4A8C7",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              background: "#F4A8C7",
            }}
          />
          {site.city}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 82,
            lineHeight: 1.05,
            fontWeight: 700,
            maxWidth: 950,
          }}
        >
          {site.name}
        </div>
        <div style={{ marginTop: 24, fontSize: 38, color: "#F4A8C7" }}>
          {site.tagline}
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 26,
            color: "rgba(246,242,252,0.78)",
            maxWidth: 900,
          }}
        >
          {site.heroSubtitle}
        </div>
      </div>
    ),
    size,
  );
}
