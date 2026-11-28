import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, site } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview card shown when the site link is shared (LinkedIn, X, Facebook, WhatsApp...).
export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/images/abdullah-al-jubayer.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px 96px",
          background: "#fafaf7",
          color: "#16161a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 740 }}>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 34, color: "#3d3d44", marginTop: 20 }}>
            {`${profile.role} · ${profile.tagline}`}
          </div>
          <div style={{ fontSize: 26, color: "#2f5d50", marginTop: 48 }}>
            {site.url.replace("https://", "")}
          </div>
        </div>
        <img
          src={photoSrc}
          alt=""
          width={320}
          height={400}
          style={{ objectFit: "cover", borderRadius: 28, border: "2px solid #e6e4dd" }}
        />
      </div>
    ),
    size,
  );
}
