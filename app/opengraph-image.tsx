/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "FaultPlane — Keep AI Agents Running Through Server Failures.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public", "icon.png"));
const logoDataUrl = `data:image/png;base64,${logo.toString("base64")}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          backgroundColor: "#080d16",
          color: "#f8fafc",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img
            alt=""
            src={logoDataUrl}
            style={{ width: 52, height: 52 }}
          />
          <span style={{ fontSize: 28, fontWeight: 700 }}>FaultPlane</span>
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 1050,
            flexDirection: "column",
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
          }}
        >
          <span>Keep AI Agents Running</span>
          <span style={{ color: "#60a5fa" }}>Through Server Failures.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <span
            style={{
              border: "1px solid #475569",
              borderRadius: 999,
              padding: "10px 18px",
              color: "#cbd5e1",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            faultplane.io
          </span>
        </div>
      </div>
    ),
    size,
  );
}
