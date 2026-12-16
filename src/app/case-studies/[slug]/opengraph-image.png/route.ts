import { notFound } from "next/navigation";
import { caseStudies } from "@/data/case-studies";
import { renderOgImage } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return renderOgImage({
    title: study.title,
    description: study.intro,
    label: "Case study",
    meta: "Naseh",
  });
}
