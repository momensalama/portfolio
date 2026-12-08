import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { DATA } from "@/data/resume";
import { getSortedPosts, postSlug } from "@/lib/posts";
import { SOCIAL_IMAGE_SIZE, createPageMetadata, HOME_TITLE } from "@/lib/site-metadata";
import { profileJsonLd } from "@/lib/site-structured-data";
import { formatDate } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: { absolute: HOME_TITLE },
  description: DATA.description,
  path: "/",
  image: { url: "/opengraph-image-v2.png", alt: HOME_TITLE, ...SOCIAL_IMAGE_SIZE },
});

export default function Home() {
  const latestPosts = getSortedPosts().slice(0, 3);

  return (
    <div className="portfolio-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: profileJsonLd }}
      />
      <section className="portfolio-hero" aria-labelledby="intro-title">
        <div className="hero-copy enter">
          <h1 id="intro-title">{DATA.name}</h1>
          <p className="hero-role">
            {DATA.role} based in{" "}
            <a href={DATA.locationLink}>{DATA.location}</a>
          </p>
          <p className="hero-summary">{DATA.summary}</p>
          {DATA.available && (
            <p className="hero-availability">{DATA.availabilityLabel}</p>
          )}
          <div className="hero-actions">
            <a
              href={DATA.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-action"
              aria-label="View CV (PDF, opens in a new tab)"
            >
              <FileText aria-hidden size={17} />
              View CV
            </a>
            <a href={DATA.cvUrl} download className="hero-download">
              <Download aria-hidden size={17} />
              Download PDF
            </a>
          </div>
        </div>

        <figure className="hero-portrait">
          <Image
            src={DATA.avatarUrl}
            alt="Momen Salama smiling"
            width={1142}
            height={1280}
            sizes="(max-width: 42rem) min(80vw, 28rem), (max-width: 77rem) min(calc(36vw - 1.75rem), 25.75rem), 25.75rem"
            fetchPriority="high"
            loading="eager"
          />
        </figure>
      </section>

      <section
        className="portfolio-section"
        id="experience"
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title" className="section-heading">Experience</h2>

        <ol className="experience-list">
          {DATA.work.map((job) => (
            <li key={job.company} className="experience-entry">
              <div>
                <h3>
                  {"href" in job ? (
                    <a href={job.href} className="link">{job.company}</a>
                  ) : job.company}
                </h3>
                <p className="entry-role">{job.title}</p>
                <p className="entry-meta">
                  {job.start} to {job.end}<br />
                  {job.location}
                </p>
              </div>
              <div>
                {"context" in job && (
                  <p className="experience-context">{job.context}</p>
                )}
                {"feature" in job && (
                  <div className="experience-feature">
                    <h4>{job.feature.title}</h4>
                    <p>{job.feature.description}</p>
                  </div>
                )}
                <ul className="experience-highlights">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="portfolio-section" id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="section-heading">Selected projects</h2>

        <div className="work-grid">
          {DATA.projects.map((project) => (
            <article key={project.title} className="project-card">
              <Image
                className="project-preview"
                src={project.image.src}
                alt={project.image.alt}
                width={1440}
                height={900}
                sizes="(max-width: 56rem) 92vw, (max-width: 77rem) calc(45vw - 1.25rem), 34rem"
                loading="lazy"
              />
              <h3 className="project-title">{project.title}</h3>
              <p className="portfolio-description">{project.description}</p>
              <ul
                className="project-stack"
                role="list"
                aria-label={`Technologies used in ${project.title}`}
              >
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <footer className="project-links">
                <a href={project.href} className="link">
                  Live demo<span className="sr-only"> for {project.title}</span>
                  <ArrowUpRight aria-hidden size={15} />
                </a>
                <a href={project.source} className="link">
                  Source code<span className="sr-only"> for {project.title}</span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="portfolio-section" id="latest-writing">
          <h2 className="section-heading">Latest writing</h2>
          <ol className="latest-writing-list" role="list">
            {latestPosts.map((post) => {
              const slug = postSlug(post);

              return (
                <li key={slug}>
                  <h3>
                    <Link href={`/blog/${slug}`} className="link">
                      {post.title}
                    </Link>
                  </h3>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </li>
              );
            })}
          </ol>
          <Link href="/blog" className="link latest-writing-more">All writing</Link>
        </section>
      )}

      <div className="portfolio-section profile-details">
        <section aria-labelledby="skills-title">
          <h2 id="skills-title" className="section-heading">Skills and tools</h2>
          <dl className="skills-list">
            {DATA.skills.map((skill) => (
              <div key={skill.group}>
                <dt>{skill.group}</dt>
                <dd>{skill.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="education-title">
          <h2 id="education-title" className="section-heading">Education</h2>
          {DATA.education.map((school) => (
            <div key={school.school}>
              <a href={school.href} className="link">{school.school}</a>
              <p className="portfolio-description">
                {school.degree}, {school.start} to {school.end}
              </p>
            </div>
          ))}
        </section>
      </div>

      <section className="portfolio-contact" id="contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Let’s talk.</h2>
          {DATA.available && (
            <p>{DATA.availabilityDescription}</p>
          )}
        </div>
        <a href={`mailto:${DATA.contact.email}`} className="link">
          {DATA.contact.email}
        </a>
      </section>
    </div>
  );
}
