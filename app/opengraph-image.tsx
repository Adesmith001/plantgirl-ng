import { ImageResponse } from "next/og";
export const alt = "PLANTGIRLNG — care for your everyday";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f4f5ef",
          color: "#234b36",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "80px",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 35 }}>
          PLANTGIRLNG | BOTANICAL WELLNESS & LIVING
        </div>
        <div style={{ fontSize: 62 }}>Plants, care</div>
        <div style={{ fontSize: 62 }}>and everyday life.</div>
        <div style={{ fontSize: 62 }}>PLANTGIRLNG</div>
      </div>
    ),
    size
  );
}
