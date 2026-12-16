import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { TechList } from "@/components/tech-list";
import { createPageMetadata, SOCIAL_IMAGE_SIZE, socialImagePath } from "@/lib/site-metadata";

export const dynamicParams = false;

type StudyProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: StudyProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  const path = `/case-studies/${slug}`;
  return createPageMetadata({
    title: study.title,
    description: study.intro,
    path,
    image: { url: socialImagePath(path), alt: study.title, ...SOCIAL_IMAGE_SIZE },
  });
}

export default async function CaseStudy({ params }: StudyProps) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="writing-article">
      <header className="article-heading">
        <Link href="/#featured" className="inline-action article-back">
          <ArrowLeft size={16} aria-hidden /> Selected work
        </Link>
        <h1>{study.title}</h1>
        <p>{study.intro}</p>
        <TechList title={study.title} items={study.technologies} />
      </header>
      <Image src={study.image} alt="" width={560} height={260} className="w-full rounded-md" />
      <div className="prose mt-9 max-w-none">
        {study.sections.map(({ heading, text }) => (
          <section key={heading} className="mb-8">
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
      {next !== study && (
        <nav aria-label="Next case study" className="mt-12 border-t pt-6">
          <span className="block text-sm text-muted-foreground">Next case study</span>
          <Link className="inline-action" href={`/case-studies/${next.slug}`}>
            {next.title} <ArrowRight size={16} aria-hidden />
          </Link>
        </nav>
      )}
    </article>
  );
}
