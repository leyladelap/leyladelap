import { ImageResponse } from "next/og";
import { logoLeyla } from "./logo-leyla";

export const size = { width: 512, height: 512 };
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
          background: "#FBF6F0",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoLeyla} alt="" width={400} height={117} />
      </div>
    ),
    { ...size }
  );
}
