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
          background: "#0c2a3a",
          borderRadius: 36,
        }}
      >
        <div
          style={{
            width: 78,
            height: 78,
            background: "#1f6b66",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
