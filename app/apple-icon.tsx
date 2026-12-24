import { ImageResponse } from "next/og";
import { logoLeyla } from "./logo-leyla";

export const size = { width: 180, height: 180 };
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
          background: "#FBF6F0",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoLeyla} alt="" width={140} height={57} />
      </div>
    ),
    { ...size }
  );
}
