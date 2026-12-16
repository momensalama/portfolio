import type { Metadata } from "next";
import { DATA } from "@/data/resume";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };
export const HOME_TITLE = `${DATA.name} | ${DATA.role}`;
export const WRITING_TITLE = "Writing";
export const WRITING_DESCRIPTION =
  "I write about making interfaces easier to use and tests faster to run.";

// Use a fresh URL for the portrait cards so sharing services can fetch the new artwork.
export function socialImagePath(path: string) {
  const file = path === "/" ? "/opengraph-image-v2.png" : `${path}/opengraph-image.png`;
  return `${file}?v=fullstack`;
}

export const WRITING_IMAGE = {
  url: socialImagePath("/blog"),
  alt: `Writing by ${DATA.name}`,
  ...SOCIAL_IMAGE_SIZE,
};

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
  article?: { publishedTime: string; modifiedTime?: string; authorUrl?: string };
}): Metadata {
  const socialTitle = typeof title === "string" ? `${title} | ${DATA.name}` : title.absolute;
  const url = new URL(path, DATA.url).href;
  const socialImage = { ...image, url: new URL(image.url, DATA.url).href };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: DATA.name,
      locale: "en_US",
      images: [socialImage],
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: article.authorUrl ? [article.authorUrl] : undefined,
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}
