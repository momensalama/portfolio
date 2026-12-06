import { DATA } from "@/data/resume";
import { HOME_TITLE } from "@/lib/site-metadata";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const runtime = "edge";

export const alt = HOME_TITLE;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    title: DATA.name,
    label: DATA.role,
    includePortrait: true,
  });
}
