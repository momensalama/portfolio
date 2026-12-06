import type { Metadata } from "next";
import { DATA } from "@/data/resume";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };
export const HOME_TITLE = `${DATA.name} | ${DATA.role}`;
export const WRITING_TITLE = "Writing";
export const WRITING_DESCRIPTION = "Notes on frontend engineering, accessibility, and testing product interfaces.";

export function createPageMetadata({
  title,
  description,
  path,
  image,
  article,
}: {
  title: string | { absolute: string };
  description: string;
  path: string;
  image: { url: string; alt: string; width?: number; height?: number };
  article?: { publishedTime: string; modifiedTime?: string };
}): Metadata {
  const socialTitle = typeof title === "string" ? `${title} | ${DATA.name}` : title.absolute;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: DATA.name,
      locale: "en_US",
      images: [image],
      ...(article ? { type: "article", ...article, authors: [DATA.url] } : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
