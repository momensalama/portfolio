import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { TechList } from "@/components/tech-list";

export function FeaturedWork() {
  return (
    <section className="portfolio-section" id="featured" aria-labelledby="featured-title">
      <div className="section-top">
        <h2 id="featured-title" className="section-heading">Selected work</h2>
        <p>Case studies from Naseh</p>
      </div>
      <div className="study-grid">
        {caseStudies.map(({ slug, title, intro, image, technologies }) => (
          <Link
            key={slug}
            href={`/case-studies/${slug}`}
            className="study"
            aria-labelledby={`${slug} ${slug}-action`}
          >
            <div className="study-art">
              <Image src={image} alt="" width={560} height={260} />
            </div>
            <h3 id={slug} className="study-name">{title}</h3>
            <p className="study-intro">{intro}</p>
            <TechList title={title} items={technologies} />
            <span id={`${slug}-action`} className="study-action">
              Read case study <ArrowRight size={17} aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
