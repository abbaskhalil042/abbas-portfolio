import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon: the AK monogram on ink with a rose dot. */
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
          background: "#161616",
          color: "#F6F3EF",
          fontSize: 76,
          fontWeight: 800,
          letterSpacing: -4,
          position: "relative",
        }}
      >
        AK
        <div style={{ position: "absolute", top: 34, right: 34, width: 22, height: 22, borderRadius: 11, background: "#BE123C" }} />
      </div>
    ),
    size
  );
}
