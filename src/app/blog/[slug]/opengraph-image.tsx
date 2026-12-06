import { allPosts } from "content-collections";
import { formatDate } from "@/lib/utils";
import { postSlug } from "@/lib/posts";
import { notFound } from "next/navigation";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const runtime = "edge";

export const alt = "Blog post";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = allPosts.find((p) => postSlug(p) === slug);
  if (!post) notFound();

  return renderOgImage({
    title: post.title,
    description: post.summary,
    label: "Writing",
    meta: formatDate(post.publishedAt),
  });
}
