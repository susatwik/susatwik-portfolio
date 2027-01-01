import { ImageResponse } from "next/og";

export const alt = "Susatwik Manuri — Full-Stack & AI Developer";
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
          justifyContent: "center",
          padding: "90px",
          color: "#f8fafc",
          background: "radial-gradient(circle at 78% 18%, #1d4ed8 0%, #0f172a 38%, #040814 72%)",
          border: "1px solid #1e3a8a",
        }}
      >
        <div style={{ display: "flex", color: "#93c5fd", fontSize: 24, letterSpacing: 6, marginBottom: 34 }}>
          SOFTWARE ENGINEER / AI DEVELOPER
        </div>
        <div style={{ display: "flex", fontSize: 100, fontWeight: 800, letterSpacing: -5, lineHeight: 1.1 }}>
          Susatwik
        </div>
        <div style={{ display: "flex", fontSize: 100, fontWeight: 800, letterSpacing: -5, lineHeight: 1.1, color: "#93c5fd" }}>
          Manuri.
        </div>
        <div style={{ display: "flex", fontSize: 25, color: "#cbd5e1", marginTop: 42 }}>
          AI Agents · Full-Stack Development · Real-World Engineering
        </div>
        <div style={{ display: "flex", fontSize: 21, color: "#94a3b8", marginTop: 14 }}>
          susatwikmanuri.vercel.app
        </div>
      </div>
    ),
    size
  );
}
