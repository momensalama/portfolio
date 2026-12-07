import { DATA } from "@/data/resume";
import { renderOgImage } from "@/lib/og";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    title: DATA.name,
    label: DATA.role,
    includePortrait: true,
  });
}
