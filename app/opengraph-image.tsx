import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The social card every page shares (LinkedIn, X, Slack): the ProvidusAI logo and line on the site's dark ground.
export const alt = "ProvidusAI — Turn any document into usable data";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/providus-ai/logo-white.png"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 96, gap: 48, background: "#0d0d0d", color: "#ffffff" }}>
        {/* 3676 × 886 source */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={415} height={100} alt="" />
        <div style={{ fontSize: 64, lineHeight: 1.15, maxWidth: 900 }}>Turn any document into usable data</div>
        <div style={{ fontSize: 30, color: "#a3a3a3" }}>Parsing, extraction and redaction for Arabic and English documents</div>
      </div>
    ),
    size,
  );
}
