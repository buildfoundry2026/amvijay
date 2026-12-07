import { ImageResponse } from "next/og";

export const alt = "Vijay Kumar — Lead Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background:
            "radial-gradient(ellipse 90% 70% at 50% -20%, rgba(245, 236, 214, 0.9), rgba(245, 236, 214, 0) 65%), radial-gradient(ellipse 50% 45% at 100% 0%, rgba(210, 230, 240, 0.45), rgba(210, 230, 240, 0) 60%), #faf9f5",
          color: "#171717",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 28,
            letterSpacing: "-0.02em",
            color: "#404040",
          }}
        >
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            Vijay Kumar
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.35,
              color: "#404040",
              maxWidth: 900,
            }}
          >
            Lead Product Designer for enterprise B2B and complex workflows
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 24,
            color: "#525252",
          }}
        >
          <span>15 years · Open to senior and lead roles</span>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "#5eb8c9",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
