import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";
import { SOCIAL_IMAGE_SIZE } from "@/lib/site-metadata";

export const OG_SIZE = SOCIAL_IMAGE_SIZE;
export const OG_CONTENT_TYPE = "image/png";

async function loadAsset(url: URL) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load social image asset: ${response.status}`);
  return response.arrayBuffer();
}

async function loadFonts() {
  try {
    const [body, display] = await Promise.all([
      loadAsset(new URL("../../public/fonts/CabinetGrotesk-Medium.ttf", import.meta.url)),
      loadAsset(new URL("../../public/fonts/ClashDisplay-Semibold.ttf", import.meta.url)),
    ]);
    return [
      { name: "Cabinet Grotesk", data: body, weight: 400 as const, style: "normal" as const },
      { name: "Clash Display", data: display, weight: 600 as const, style: "normal" as const },
    ];
  } catch (error) {
    console.error("Social image font loading failed:", error);
    return undefined;
  }
}

async function loadPortrait() {
  try {
    const image = new Uint8Array(
      await loadAsset(new URL("../../public/images/og-portrait.jpg", import.meta.url))
    );
    return `data:image/jpeg;base64,${btoa(String.fromCharCode(...image))}`;
  } catch (error) {
    console.error("Social image portrait loading failed:", error);
    return undefined;
  }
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
          fontFamily: fonts ? "Cabinet Grotesk" : undefined,
        }}
      >
        <div style={{ display: "flex", color: "#e3e8ac", fontSize: 30 }}>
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
                fontFamily: fonts ? "Clash Display" : undefined,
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
    { ...OG_SIZE, fonts }
  );
}
