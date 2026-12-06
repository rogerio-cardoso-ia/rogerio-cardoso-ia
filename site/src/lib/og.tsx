import { ImageResponse } from "next/og";
import { brand } from "@/content/brand";

// Shared Open Graph card (1200x630), rendered to PNG at build time.
// Used by the home page and by every article, so links shared on LinkedIn and WhatsApp show a preview.
export const ogSize = { width: 1200, height: 630 };

export function renderOgImage({ kicker, title, footer, mark = brand.mark }: { kicker: string; title: string; footer: string; mark?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0f172a",
          color: "#f8fafc",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#2563eb",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {mark}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#93c5fd" }}>{kicker}</div>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 56 : 68, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 26, color: "#cbd5e1" }}>{footer}</div>
      </div>
    ),
    ogSize,
  );
}
