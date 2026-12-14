import { readFileSync } from "fs";
import { join } from "path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Aron Roni — Portfolio, Programming & Data Analytics";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const root = process.cwd();
  const bodoniFont = readFileSync(
    join(
      root,
      "node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-600-normal.woff"
    )
  );
  const plexSansFont = readFileSync(
    join(
      root,
      "node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff"
    )
  );
  const plexMonoFont = readFileSync(
    join(
      root,
      "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff"
    )
  );
  const portraitBuffer = readFileSync(
    join(root, "public/images/aron-roni-og-thumb.jpg")
  );
  const portraitDataUri = `data:image/jpeg;base64,${portraitBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#F1ECE1",
          padding: 28,
          color: "#6F4316",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            border: "2px solid #B58D5E",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top Metadata Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "2px solid #B58D5E",
              padding: "16px 28px",
              fontFamily: "IBM Plex Mono",
              fontSize: 18,
              color: "#6F4316",
            }}
          >
            <span>PORTFOLIO / ARON RONI / 2026</span>
            <span>aronroni.vercel.app</span>
          </div>

          {/* Main Split Composition */}
          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "stretch",
            }}
          >
            {/* Left Editorial Typography */}
            <div
              style={{
                display: "flex",
                flex: 1,
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "36px 36px",
                borderRight: "2px solid #B58D5E",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontFamily: "Bodoni Moda",
                    fontSize: 112,
                    lineHeight: 0.92,
                    color: "#A86B2D",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Aron Roni
                </span>
                <span
                  style={{
                    marginTop: 22,
                    fontFamily: "IBM Plex Sans",
                    fontSize: 28,
                    lineHeight: 1.35,
                    color: "#262018",
                  }}
                >
                  Turning curiosity into meaningful digital solutions.
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  fontFamily: "IBM Plex Mono",
                  fontSize: 18,
                  color: "#6F4316",
                }}
              >
                <span>C++</span>
                <span>/</span>
                <span>PYTHON</span>
                <span>/</span>
                <span>DATA ANALYTICS</span>
                <span>/</span>
                <span>AI</span>
              </div>
            </div>

            {/* Right Authentic Portrait Plate */}
            <div
              style={{
                width: 360,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 28,
                backgroundColor: "#E7dfd0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  border: "2px solid #B58D5E",
                  padding: 8,
                  backgroundColor: "#F1ECE1",
                }}
              >
                <img
                  src={portraitDataUri}
                  alt="Portrait of Aron Roni"
                  width={280}
                  height={306}
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Bodoni Moda",
          data: bodoniFont,
          style: "normal",
          weight: 600,
        },
        {
          name: "IBM Plex Sans",
          data: plexSansFont,
          style: "normal",
          weight: 400,
        },
        {
          name: "IBM Plex Mono",
          data: plexMonoFont,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
