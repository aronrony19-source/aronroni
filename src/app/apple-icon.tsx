import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F1ECE1",
          padding: 12,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            border: "3px solid #A86B2D",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#6F4316",
            fontFamily: "Georgia, serif",
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "-0.04em",
          }}
        >
          AR
        </div>
      </div>
    ),
    { ...size }
  );
}
