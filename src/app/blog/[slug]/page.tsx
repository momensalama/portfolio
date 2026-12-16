import { allPosts } from "content-collections";
import { formatDate } from "@/lib/utils";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { mdxComponents } from "@/mdx-components";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getSortedPosts, postSlug, postStaticParams } from "@/lib/posts";
import { SOCIAL_IMAGE_SIZE, createPageMetadata, socialImagePath } from "@/lib/site-metadata";
import { articleAuthor, serializeStructuredData } from "@/lib/site-structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return postStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = allPosts.find((p) => postSlug(p) === slug);

  if (!post) return undefined;

  const path = `/blog/${slug}`;
  return createPageMetadata({
    title: post.title,
    description: post.summary,
    path,
    image: post.image
      ? { url: post.image, alt: post.title }
      : { url: socialImagePath(path), alt: post.title, ...SOCIAL_IMAGE_SIZE },
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authorUrl: articleAuthor(post.author).url,
    },
  });
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sortedPosts = getSortedPosts();
  const currentIndex = sortedPosts.findIndex((p) => postSlug(p) === slug);
  const post = sortedPosts[currentIndex];

  if (!post) {
    notFound();
  }

  const newerPost = currentIndex > 0 ? sortedPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] : null;

  const author = articleAuthor(post.author);
  const url = new URL(`/blog/${slug}`, DATA.url).href;
  const jsonLd = serializeStructuredData({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    description: post.summary,
    image: new URL(post.image ?? socialImagePath(`/blog/${slug}`), DATA.url).href,
    url,
    mainEntityOfPage: url,
    author,
  });

  return (
    <article className="writing-article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <header className="article-heading">
        <Link href="/blog" className="inline-action article-back">
          <ArrowLeft size={16} aria-hidden /> All writing
        </Link>
        <h1>{post.title}</h1>
        <p>{post.summary}</p>
        <p className="article-byline">
          {author.url ? <Link href="/">{author.name}</Link> : <span>{author.name}</span>}
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.updatedAt && post.updatedAt !== post.publishedAt && (
            <span>Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time></span>
          )}
        </p>
      </header>

      <div className="prose max-w-none border-t pt-8">
        <MDXContent code={post.mdx} components={mdxComponents} />
      </div>

      {(newerPost || olderPost) && (
        <nav
          aria-label="More posts"
          className="mt-14 flex flex-col gap-6 border-t pt-8 text-sm sm:flex-row sm:justify-between"
        >
          {newerPost && (
            <Link href={`/blog/${postSlug(newerPost)}`} className="group max-w-[20rem]">
              <span className="block text-muted-foreground">← Newer</span>
              <span className="transition-colors group-hover:text-accent">
                {newerPost.title}
              </span>
            </Link>
          )}
          {olderPost && (
            <Link
              href={`/blog/${postSlug(olderPost)}`}
              className="group max-w-[20rem] sm:ml-auto sm:text-right"
            >
              <span className="block text-muted-foreground">Older →</span>
              <span className="transition-colors group-hover:text-accent">
                {olderPost.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
