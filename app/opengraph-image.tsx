import { ImageResponse } from "next/og";
import { BLUEPRINT } from "@/data/blueprint";
import { SITE } from "@/data/site";

export const alt = `${SITE.brandName} — ${BLUEPRINT.name}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Aso-Oke inspired bar aligned to gold, black & warm beige */}
        <div style={{ display: "flex", width: "100%", height: 14 }}>
          <div style={{ flex: 1, background: "#D4AF37" }} />
          <div style={{ width: 64, background: "#000000" }} />
          <div style={{ width: 90, background: "#F5F5DC" }} />
          <div style={{ width: 42, background: "#B59224" }} />
          <div style={{ flex: 1, background: "#D4AF37" }} />
          <div style={{ width: 54, background: "#000000" }} />
          <div style={{ width: 90, background: "#F5F5DC" }} />
          <div style={{ flex: 1, background: "#D4AF37" }} />
        </div>

        {/* Center Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "48px 72px",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 28,
            }}
          >
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: "0.02em",
                color: "#FFFFFF",
              }}
            >
              {SITE.brandName}
            </span>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#D4AF37",
                textTransform: "uppercase",
              }}
            >
              {SITE.tagline}
            </span>
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: "#D4AF37",
              marginBottom: 16,
            }}
          >
            {BLUEPRINT.name}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#FFFFFF",
              maxWidth: 960,
            }}
          >
            <span>Make more money in</span>
            <span style={{ color: "#D4AF37" }}>6 months or less.</span>
          </div>

          <div
            style={{
              marginTop: 24,
              fontSize: 24,
              color: "#D4D4D8",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            {SITE.audiencePromise}
          </div>
        </div>

        {/* Bottom Warm Beige Strip */}
        <div
          style={{
            background: "#F5F5DC",
            color: "#000000",
            padding: "22px 72px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          <span>Free Business Assessment · folugboji.com</span>
          <span>WhatsApp: {SITE.contact.whatsappLabel}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
