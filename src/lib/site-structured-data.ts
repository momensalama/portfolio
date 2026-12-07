import { DATA } from "@/data/resume";

const profileUrl = new URL("/", DATA.url).href;
const education = DATA.education[0];
const person = {
  "@type": "Person",
  "@id": new URL("#momen", profileUrl).href,
  name: DATA.name,
  url: profileUrl,
} as const;

export function serializeStructuredData(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function articleAuthor(author?: string) {
  const name = author?.trim();
  return name && name !== DATA.name
    ? { "@type": "Person", name, url: undefined }
    : person;
}

export const profileJsonLd = serializeStructuredData({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": new URL("#profile", profileUrl).href,
  url: profileUrl,
  name: DATA.name,
  description: DATA.description,
  mainEntity: {
    ...person,
    jobTitle: DATA.role,
    image: new URL(DATA.avatarUrl, profileUrl).href,
    sameAs: DATA.contact.social.map((account) => account.url),
    homeLocation: { "@type": "Place", name: DATA.location },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
      url: education.href,
    },
  },
});
