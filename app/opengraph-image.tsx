import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Default social share image for every page (CLAUDE.md section 5: built in
// code). Colours are the fixed logo colours from styles/prasim-palette.css
// (ImageResponse can't read CSS variables).
const NAVY = "#011C54"; // --color-footer / secondary-900
const GREEN = "#0CAD32"; // --color-brand / primary-500
const PALE = "#EDFBED"; // primary-50
const TEXT = "#4E5A6C"; // neutral-700

export const alt = `${site.name}: Web, Software & Digital Growth in Kailali, Nepal`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: `linear-gradient(110deg, #FFFFFF 0%, #FFFFFF 55%, ${PALE} 100%)`,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <svg width="150" height="181" viewBox="0 0 429 517">
            <polygon fill={GREEN} points="2,125 222,5 427,120 427,323 195,445 195,343 325,273 325,175 210,108 80,178" />
            <polygon fill="#000" opacity="0.22" points="195,343 195,445 272,404" />
            <polygon fill={NAVY} points="55,235 208,155 275,192 145,265 145,512 55,462" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 96, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
              <span style={{ color: NAVY }}>Prasim</span>
              <span style={{ color: GREEN, marginLeft: 22 }}>Tech</span>
            </div>
            <div style={{ fontSize: 34, color: NAVY, marginTop: 12, fontWeight: 600 }}>
              {site.taglineParts.join("  •  ")}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", width: 140, height: 8, borderRadius: 4, background: GREEN, marginTop: 56 }} />
        <div style={{ fontSize: 40, color: TEXT, marginTop: 32, fontWeight: 600 }}>
          Web, Software &amp; Digital Growth · Kailali, Nepal
        </div>
      </div>
    ),
    size,
  );
}
