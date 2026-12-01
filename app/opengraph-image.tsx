import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: I manage AI products in healthcare, and I still build software myself.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The share image is the cover: orange name band, white headline band, the three series bands. */
export default function OgImage() {
  const band = (bg: string, fg: string, label: string) => (
    <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 40px", background: bg, color: fg, fontSize: 28, fontWeight: 600 }}>{label}</div>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", color: "#1a1a1a", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", background: "#e2611c", padding: "36px 64px 28px" }}>
          <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1 }}>{site.shortName}</div>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 64px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 60, lineHeight: 1.08, fontWeight: 500, maxWidth: 1040 }}>
            <span>I manage AI products in healthcare, and I still&nbsp;</span>
            <span style={{ color: "#e2611c" }}>build</span>
            <span>&nbsp;software myself.</span>
          </div>
        </div>
        <div style={{ display: "flex", height: 110 }}>
          {band("#2f6b3f", "#ffffff", "Decisions")}
          {band("#1d3f73", "#ffffff", "Professional work")}
          {band("#e2611c", "#1a1a1a", "Independent builds")}
        </div>
      </div>
    ),
    size,
  );
}
