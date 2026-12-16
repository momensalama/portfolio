import { DATA } from "@/data/resume";
import { renderOgImage } from "@/lib/og";
import { WRITING_DESCRIPTION, WRITING_TITLE } from "@/lib/site-metadata";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    title: WRITING_TITLE,
    description: WRITING_DESCRIPTION,
    label: DATA.role,
  });
}
