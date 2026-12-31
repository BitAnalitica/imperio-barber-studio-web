import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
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
          background: "#111111",
          border: "3px solid #D4A537",
          color: "#D4A537",
          fontSize: 38,
          fontWeight: 700,
          fontFamily: "Georgia, serif",
        }}
      >
        I
      </div>
    ),
    size,
  );
}
