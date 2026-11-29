import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const BG = "#F6F3EF";
const FG = "#161616";
const MUTED = "#635E59";
const ACCENT = "#BE123C";
const BORDER = "#DDD6CE";

/** Shared Open Graph card, matching the site's light theme. */
export function renderOg({ eyebrow, title, subtitle, footer }: { eyebrow: string; title: string; subtitle?: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          backgroundImage: `radial-gradient(${BORDER} 1.5px, transparent 1.5px)`,
          backgroundSize: "28px 28px",
          color: FG,
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: FG,
              color: BG,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            AK
          </div>
          <span style={{ fontSize: 26, color: ACCENT, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
            {eyebrow}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02 }}>{title}</span>
          {subtitle ? <span style={{ marginTop: 22, fontSize: 36, color: MUTED, lineHeight: 1.3 }}>{subtitle}</span> : null}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: `2px solid ${BORDER}`, paddingTop: 24, fontSize: 26 }}>
          <span style={{ fontWeight: 700 }}>Abbas Khalil</span>
          <span style={{ color: MUTED }}>{footer}</span>
        </div>
      </div>
    ),
    ogSize
  );
}
