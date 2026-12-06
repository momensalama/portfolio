import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";
import { allPosts } from "content-collections";
import { postSlug } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", DATA.url).href },
    { url: new URL("/blog", DATA.url).href },
    ...allPosts.map((post) => ({
      url: new URL(`/blog/${postSlug(post)}`, DATA.url).href,
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
  ];
}
