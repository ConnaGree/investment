import { ImageResponse } from "next/og";

export const alt = "Blue Nile Pacific Partners";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#0c2a3a",
          padding: "64px 72px",
          color: "#ffffff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        <div
          style={{
            position: "absolute",
            right: "-80px",
            bottom: "-120px",
            width: "420px",
            height: "420px",
            borderRadius: "999px",
            background: "rgba(31, 107, 102, 0.35)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "18px",
              height: "18px",
              background: "#1f6b66",
            }}
          />
          <div
            style={{
              fontSize: "22px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.7)",
              fontWeight: 600,
            }}
          >
            Ethiopia to Oregon
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            position: "relative",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            Blue Nile Pacific Partners
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.35,
              color: "rgba(255,255,255,0.82)",
              maxWidth: "820px",
            }}
          >
            Connecting Ethiopian investors with EB-5 opportunities that create
            American jobs in Oregon.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
