import Image from "next/image";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { DATA } from "@/data/resume";
import { SOCIAL_IMAGE_SIZE, createPageMetadata, HOME_TITLE } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  title: { absolute: HOME_TITLE },
  description: DATA.description,
  path: "/",
  image: { url: "/opengraph-image", alt: HOME_TITLE, ...SOCIAL_IMAGE_SIZE },
});

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    "@id": new URL("/#momen", DATA.url).href,
    name: DATA.name,
    jobTitle: DATA.role,
    description: DATA.description,
    url: DATA.url,
    image: new URL(DATA.avatarUrl, DATA.url).href,
    sameAs: DATA.contact.social.map((profile) => profile.url),
  },
};

export default function Home() {
  return (
    <div className="portfolio-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <section className="portfolio-hero" aria-labelledby="intro-title">
        <div className="hero-copy enter">
          <h1 id="intro-title">{DATA.name}</h1>
          <p className="hero-role">
            {DATA.role} based in{" "}
            <a href={DATA.locationLink}>{DATA.location}</a>
          </p>
          <p className="hero-summary">{DATA.summary}</p>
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
                  <a href={job.href} className="link">{job.company}</a>
                </h3>
                <p className="entry-role">{job.title}</p>
                <p className="entry-meta">
                  {job.start} to {job.end}<br />
                  {job.location}
                </p>
              </div>
              <div>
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
        <h2 id="work-title" className="section-heading">Selected work</h2>

        <div className="work-grid">
          {DATA.projects.map((project) => (
            <article key={project.title} className="project-card">
              <Image
                className="project-preview"
                src={project.image.src}
                alt={project.image.alt}
                width={1440}
                height={900}
                sizes="(max-width: 56rem) calc(100vw - 2rem), (max-width: 77rem) 30vw, 360px"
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

      <div className="portfolio-section profile-details">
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
      </div>

      <section className="portfolio-contact" id="contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Let’s talk.</h2>
          {DATA.available && (
            <p>I’m open to frontend roles and select freelance projects.</p>
          )}
        </div>
        <a href={`mailto:${DATA.contact.email}`} className="link">
          {DATA.contact.email}
        </a>
      </section>
    </div>
  );
}
