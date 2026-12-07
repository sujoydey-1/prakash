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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050505",
          border: "1px solid #2A2A2E",
          color: "#F5F1E8",
          fontSize: 15,
          fontFamily: "Georgia, serif",
          fontWeight: 600,
          letterSpacing: "0.04em",
        }}
      >
        PN
      </div>
    ),
    { ...size }
  );
}
