import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { paginate } from "@/lib/pagination";
import { formatDate } from "@/lib/utils";
import { getSortedPosts, postSlug, WRITING_PAGE_SIZE, writingPath } from "@/lib/posts";
import { createPageMetadata, WRITING_DESCRIPTION, WRITING_IMAGE, WRITING_TITLE } from "@/lib/site-metadata";

function writingTitle(page: number) {
  return page === 1 ? WRITING_TITLE : `${WRITING_TITLE}, page ${page}`;
}

export function getWritingMetadata(page: number) {
  return createPageMetadata({
    title: writingTitle(page),
    description: WRITING_DESCRIPTION,
    path: writingPath(page),
    image: WRITING_IMAGE,
  });
}

export function WritingIndex({ page }: { page: number }) {
  const { items: posts, pagination } = paginate(getSortedPosts(), {
    page,
    pageSize: WRITING_PAGE_SIZE,
  });

  return (
    <div className="writing-index">
      <header className="writing-intro enter">
        <h1>{writingTitle(page)}</h1>
        <p>{WRITING_DESCRIPTION}</p>
      </header>

      {posts.length > 0 ? (
        <ol className="writing-list" role="list">
          {posts.map((post, index) => {
            const featured = pagination.page === 1 && index === 0;
            return (
              <li key={postSlug(post)} className={featured ? "writing-feature" : undefined}>
                <Link href={`/blog/${postSlug(post)}`} className="writing-entry">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <h2>{post.title}</h2>
                  <p>{post.summary}</p>
                  <span className="writing-read" aria-hidden="true">
                    Read article <ArrowUpRight size={16} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="writing-empty">No articles yet.</p>
      )}

      {pagination.totalPages > 1 && (
        <nav aria-label="Writing pages" className="writing-pagination">
          {pagination.hasPreviousPage && (
            <Link href={writingPath(pagination.page - 1)} className="link">
              Newer posts
            </Link>
          )}
          <span className="tabular-nums text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          {pagination.hasNextPage && (
            <Link href={writingPath(pagination.page + 1)} className="link">
              Older posts
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
