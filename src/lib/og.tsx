import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";
import { SOCIAL_IMAGE_SIZE } from "@/lib/site-metadata";

const assets = join(process.cwd(), "public");

async function loadFont(filename: string) {
  const font = await readFile(join(assets, "fonts", filename));
  return new Uint8Array(font).buffer;
}

async function loadFonts() {
  const [body, display] = await Promise.all([
    loadFont("CabinetGrotesk-Medium.ttf"),
    loadFont("ClashDisplay-Semibold.ttf"),
  ]);
  return [
    { name: "Cabinet Grotesk", data: body, weight: 400 as const, style: "normal" as const },
    { name: "Clash Display", data: display, weight: 600 as const, style: "normal" as const },
  ];
}

async function loadPortrait() {
  const image = await readFile(join(assets, "images", "og-portrait.jpg"));
  return `data:image/jpeg;base64,${image.toString("base64")}`;
}

export async function renderOgImage({
  title,
  description,
  label = DATA.name,
  meta = DATA.location,
  includePortrait = false,
}: {
  title: string;
  description?: string;
  label?: string;
  meta?: string;
  includePortrait?: boolean;
}) {
  const [fonts, portrait] = await Promise.all([
    loadFonts(),
    includePortrait ? loadPortrait() : undefined,
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "66px 74px",
          backgroundColor: "#20352d",
          color: "#f7f4e8",
          fontFamily: "Cabinet Grotesk",
        }}
      >
        <div style={{ display: "flex", color: "#e3e8ac", fontSize: 36 }}>
          {label}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: portrait ? 662 : 1000,
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Clash Display",
                fontWeight: 600,
                fontSize: title.length > 60 ? 58 : title.length > 30 ? 74 : 96,
                lineHeight: 1.02,
                letterSpacing: "-0.012em",
              }}
            >
              {title}
            </div>
            {description && (
              <div
                style={{
                  display: "flex",
                  maxWidth: portrait ? 570 : 800,
                  marginTop: 20,
                  color: "#d1d8c9",
                  fontSize: 31,
                  lineHeight: 1.28,
                }}
              >
                {description}
              </div>
            )}
          </div>
          {portrait && (
            <div style={{ position: "relative", display: "flex", marginRight: 12 }}>
              <div
                style={{
                  position: "absolute",
                  display: "flex",
                  left: 12,
                  top: 12,
                  width: 356,
                  height: 356,
                  border: "1px solid #e3e8ac",
                }}
              />
              {/* ImageResponse renders the image bytes directly. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={portrait} alt="" width={356} height={356} />
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #6a7d6d",
            paddingTop: 19,
            color: "#d1d8c9",
            fontSize: 23,
          }}
        >
          <span>{meta}</span>
          {!includePortrait && <span>{DATA.name}</span>}
        </div>
      </div>
    ),
    { ...SOCIAL_IMAGE_SIZE, fonts }
  );
}
