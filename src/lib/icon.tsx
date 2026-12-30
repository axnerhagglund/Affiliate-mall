import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/sites";

/** The logo's icon file (the symbol alone) as a data URL, for images rendered at build time. */
export function logoIconDataUrl() {
  const svg = readFileSync(path.join(process.cwd(), "public", site.logo.icon));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

/** The logo's symbol on the site's primary colour. */
export function iconImage(size: number, rounded: boolean) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: site.themeColors.primary,
          borderRadius: rounded ? size * 0.22 : 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoIconDataUrl()} width={size} height={size} alt="" />
      </div>
    ),
    { width: size, height: size },
  );
}
