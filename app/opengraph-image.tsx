import { ImageResponse } from "next/og";
export const alt = "plantgirl — care for your everyday";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#e7f0e9",
          color: "#174c3c",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "80px",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 35 }}>
          PLANTGIRL & WELLNESS
        </div>
        <div style={{ fontSize: 78 }}>Good health.</div>
        <div style={{ fontSize: 78 }}>Everyday care.</div>
        <div style={{ fontSize: 78 }}>Made personal.</div>
      </div>
    ),
    size
  );
}
