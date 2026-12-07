import { allPosts } from "content-collections";

export const WRITING_PAGE_SIZE = 10;

export function writingPageCount() {
  return Math.max(1, Math.ceil(allPosts.length / WRITING_PAGE_SIZE));
}

export function writingPath(page: number) {
  return page === 1 ? "/blog" : `/blog/page/${page}`;
}

export function postSlug(post: { _meta: { path: string } }) {
  return post._meta.path.replace(/\.mdx$/, "");
}

export function postStaticParams() {
  // Next's static export needs one path even when there are no articles.
  return allPosts.length ? allPosts.map((post) => ({ slug: postSlug(post) })) : [{ slug: "__empty" }];
}

export function getSortedPosts() {
  return [...allPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}
