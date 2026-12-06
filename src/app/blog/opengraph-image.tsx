import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { WRITING_DESCRIPTION, WRITING_TITLE } from "@/lib/site-metadata";

export const runtime = "edge";

export const alt = "Writing by Momen Salama";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    title: WRITING_TITLE,
    description: WRITING_DESCRIPTION,
    label: "Frontend engineering",
    meta: "Notes",
  });
}
