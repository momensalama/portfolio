import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";
import { allPosts } from "content-collections";
import { postSlug, writingPageCount, writingPath } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", DATA.url).href },
    ...Array.from({ length: writingPageCount() }, (_, index) => ({
      url: new URL(writingPath(index + 1), DATA.url).href,
    })),
    ...allPosts.map((post) => ({
      url: new URL(`/blog/${postSlug(post)}`, DATA.url).href,
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
  ];
}
