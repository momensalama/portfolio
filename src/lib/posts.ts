import { allPosts } from "content-collections";

export function postSlug(post: { _meta: { path: string } }) {
  return post._meta.path.replace(/\.mdx$/, "");
}

export function getSortedPosts() {
  return [...allPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}
