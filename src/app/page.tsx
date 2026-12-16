import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Github, MapPin } from "lucide-react";
import { ProjectPreview } from "@/components/project-preview";
import { FeaturedWork } from "@/components/featured-work";
import { TechList } from "@/components/tech-list";
import { CopyEmail } from "@/components/copy-email";
import { DATA } from "@/data/resume";
import { getSortedPosts, postSlug } from "@/lib/posts";
import { SOCIAL_IMAGE_SIZE, createPageMetadata, HOME_TITLE, socialImagePath } from "@/lib/site-metadata";
import { profileJsonLd } from "@/lib/site-structured-data";
import { formatDate } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: { absolute: HOME_TITLE },
  description: DATA.description,
  path: "/",
  image: { url: socialImagePath("/"), alt: `Portrait of ${DATA.name}, ${DATA.role}`, ...SOCIAL_IMAGE_SIZE },
});

export default function Home() {
  const github = DATA.contact.social.find((account) => account.name === "GitHub");
  const latestPosts = getSortedPosts().slice(0, 3);

  return (
    <div className="portfolio-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: profileJsonLd }}
      />
      <section className="portfolio-hero" aria-labelledby="intro-title">
        <div className="hero-copy enter">
          <p className="hero-name">{DATA.name}</p>
          <p className="hero-role">
            <strong>{DATA.role}</strong>
            <a href={DATA.locationLink}><MapPin aria-hidden size={16} />{DATA.location}</a>
          </p>
          <h1 id="intro-title">{DATA.headline}</h1>
          <div className="hero-actions">
            <a href="#featured" className="hero-action">
              View my work <ArrowDown aria-hidden size={17} />
            </a>
            <a href={DATA.cvUrl} target="_blank" rel="noopener noreferrer"
              aria-label="View CV (PDF, opens in a new tab)">
              View CV <ArrowUpRight aria-hidden size={16} />
            </a>
            {github && <a href={github.url}><Github aria-hidden size={17} />GitHub</a>}
          </div>
        </div>

        <figure className="hero-profile">
          <div className="hero-portrait">
            <Image
              src={DATA.avatarUrl}
              alt="Momen Salama smiling"
              width={900}
              height={900}
              sizes="(max-width: 45rem) min(80vw, 27rem), min(30vw, 22rem)"
              fetchPriority="high"
              loading="eager"
            />
          </div>
          {DATA.available && (
            <figcaption className="hero-availability">{DATA.availabilityLabel}</figcaption>
          )}
        </figure>
      </section>

      <FeaturedWork />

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
                  <span>{job.start} to {job.end}</span><br />
                  {job.location}
                </p>
              </div>
              <div>
                <ul className="experience-highlights">
                  {job.highlights.map(([text, result, rest]) => (
                    <li key={text}>
                      {text}{result && <strong>{result}</strong>}{rest}
                    </li>
                  ))}
                </ul>
                {"articles" in job && (
                  <nav className="related-links" aria-label={`Articles about my work at ${job.company}`}>
                    <span><BookOpen size={16} aria-hidden />Related articles</span>
                    {job.articles.map(({ slug, label }) => (
                      <Link key={slug} href={`/blog/${slug}`} className="link">
                        {label}<ArrowRight size={15} aria-hidden />
                      </Link>
                    ))}
                  </nav>
                )}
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
              <ProjectPreview project={project} />
              <h3 className="project-title">{project.title}</h3>
              <p className="portfolio-description">{project.description}</p>
              <ul className="project-contributions" aria-label={`My work on ${project.title}`}>
                {project.contributions.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <TechList title={project.title} items={project.technologies} />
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
        <CopyEmail email={DATA.contact.email} />
      </section>
    </div>
  );
}
