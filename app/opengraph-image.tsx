import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Default Open Graph image for every page. Built once at build time (static export).
export const alt = "Wakeupsales: The CRM for solo operators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-wakeupsales.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          background: "#ff6a4d",
          backgroundImage:
            "radial-gradient(circle at 12% 8%, #ffb199 0%, rgba(255,177,153,0) 55%), radial-gradient(circle at 92% 95%, #c93a1f 0%, rgba(201,58,31,0) 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              width: 96,
              height: 96,
              borderRadius: 48,
              background: "#ffffff",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={96} height={96} alt="" style={{ borderRadius: 48 }} />
          </div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>Wakeupsales</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            The CRM for solo operators
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 36, fontWeight: 500, opacity: 0.92 }}>
            Every lead is a deal. Every deal shows its next step.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
