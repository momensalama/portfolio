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
  const image = await readFile(join(assets, DATA.avatarUrl));
  return `data:image/jpeg;base64,${image.toString("base64")}`;
}

function Portrait({ portrait, photoSize }: { portrait: string; photoSize: number }) {
  return (
    <div style={{ display: "flex", padding: "0 12px 12px 0" }}>
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 12,
          top: 12,
          width: photoSize,
          height: photoSize,
          border: "1px solid #e3e8ac",
          borderRadius: 6,
        }}
      />
      {/* ImageResponse renders the image bytes directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={portrait} alt="" width={photoSize} height={photoSize} style={{ borderRadius: 6 }} />
    </div>
  );
}

// Keep the name, role and portrait inside the center square for small link previews.
export async function renderProfileImage() {
  const [fonts, portrait] = await Promise.all([loadFonts(), loadPortrait()]);
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#20352d",
          color: "#f7f4e8",
          fontFamily: "Cabinet Grotesk",
        }}
      >
        <Portrait portrait={portrait} photoSize={340} />
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontFamily: "Clash Display",
            fontWeight: 600,
            fontSize: 68,
            letterSpacing: "-0.02em",
          }}
        >
          {DATA.name}
        </div>
        <div style={{ display: "flex", color: "#e3e8ac", fontSize: 42 }}>{DATA.role}</div>
      </div>
    ),
    { ...SOCIAL_IMAGE_SIZE, fonts }
  );
}

export async function renderOgImage({
  title,
  description,
  label = DATA.name,
  meta = DATA.location,
}: {
  title: string;
  description?: string;
  label?: string;
  meta?: string;
}) {
  const [fonts, portrait] = await Promise.all([loadFonts(), loadPortrait()]);
  const titleSize = title.length > 60 ? 50 : title.length > 30 ? 58 : 80;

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
              width: 728,
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Clash Display",
                fontWeight: 600,
                fontSize: titleSize,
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
                  marginTop: 20,
                  color: "#d1d8c9",
                  fontSize: 30,
                  lineHeight: 1.28,
                }}
              >
                {description}
              </div>
            )}
          </div>
          <Portrait portrait={portrait} photoSize={256} />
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
          <span>{DATA.name}</span>
        </div>
      </div>
    ),
    { ...SOCIAL_IMAGE_SIZE, fonts }
  );
}
