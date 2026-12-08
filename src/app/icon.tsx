import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0b1f17",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ position: "relative", width: 24, height: 26, display: "flex" }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 4,
              width: 0,
              height: 0,
              borderLeft: "8px solid transparent",
              borderRight: "8px solid transparent",
              borderBottom: "9px solid #2a7a4d",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 0,
              width: 0,
              height: 0,
              borderLeft: "12px solid transparent",
              borderRight: "12px solid transparent",
              borderBottom: "13px solid #1b5c3a",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 9,
              width: 6,
              height: 5,
              background: "#6b4423",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -2,
              left: 10,
              width: 4,
              height: 4,
              background: "#d4af37",
              borderRadius: "50%",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
