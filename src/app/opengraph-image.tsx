import { ImageResponse } from "next/og";

export const alt = "Dhrumil Solanki, application security consultant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 80, background: "#0e1726", color: "#ece6d8", fontSize: 32,
        }}
      >
        <div style={{ color: "#f5b841", fontSize: 28 }}>$ whoami</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>Dhrumil Solanki</div>
          <div style={{ marginTop: 12, color: "#9aa7bf" }}>Application security consultant, KPMG India</div>
        </div>
        <div style={{ color: "#9aa7bf", fontSize: 26 }}>Web & API pentesting · OWASP · Red teaming · CEH · CNSP · CAP</div>
      </div>
    ),
    size,
  );
}
