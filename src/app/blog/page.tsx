import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { paginate, normalizePage } from "@/lib/pagination";
import { formatDate } from "@/lib/utils";
import { getSortedPosts, postSlug } from "@/lib/posts";
import { SOCIAL_IMAGE_SIZE, createPageMetadata, WRITING_DESCRIPTION, WRITING_TITLE } from "@/lib/site-metadata";

type BlogProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

const PAGE_SIZE = 10;

function getPage(page: string | string[] | undefined, totalPosts: number) {
  const totalPages = Math.max(1, Math.ceil(totalPosts / PAGE_SIZE));
  return normalizePage(typeof page === "string" ? page : undefined, totalPages);
}

function writingPath(page: number) {
  return page === 1 ? "/blog" : `/blog?page=${page}`;
}

export async function generateMetadata({ searchParams }: BlogProps) {
  const { page } = await searchParams;
  return createPageMetadata({
    title: WRITING_TITLE,
    description: WRITING_DESCRIPTION,
    path: writingPath(getPage(page, getSortedPosts().length)),
    image: {
      url: "/blog/opengraph-image",
      alt: "Writing by Momen Salama",
      ...SOCIAL_IMAGE_SIZE,
    },
  });
}

export default async function BlogPage({ searchParams }: BlogProps) {
  const { page: pageParam } = await searchParams;
  const sortedPosts = getSortedPosts();
  const { items: posts, pagination } = paginate(sortedPosts, {
    page: getPage(pageParam, sortedPosts.length),
    pageSize: PAGE_SIZE,
  });

  return (
    <div className="writing-index">
      <header className="writing-intro enter">
        <h1>{WRITING_TITLE}</h1>
        <p>{WRITING_DESCRIPTION}</p>
      </header>

      {posts.length > 0 ? (
        <ol className="writing-list">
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
        <nav aria-label="Pagination" className="writing-pagination">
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
