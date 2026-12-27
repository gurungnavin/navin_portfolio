import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same colors as the dark theme in globals.css
const BACKGROUND = "#0a0b0d";
const FOREGROUND = "#e6e7ea";
const MUTED = "#8b8f98";
const LINE = "#23262d";
const ACCENT = "#f5c518";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: FOREGROUND,
          backgroundColor: BACKGROUND,
          backgroundImage: `linear-gradient(to right, ${LINE} 1px, transparent 1px), linear-gradient(to bottom, ${LINE} 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      >
        <div style={{ width: 56, height: 56, backgroundColor: ACCENT }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, letterSpacing: -4, lineHeight: 1 }}>
            {siteConfig.name}
          </div>
          <div style={{ marginTop: 28, fontSize: 44, color: ACCENT }}>
            {siteConfig.role}
          </div>
        </div>
        <div style={{ fontSize: 28, color: MUTED }}>
          {new URL(siteConfig.url).host}
        </div>
      </div>
    ),
    size,
  );
}
