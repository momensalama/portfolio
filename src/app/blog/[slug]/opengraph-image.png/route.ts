import { allPosts } from "content-collections";
import { notFound } from "next/navigation";
import { renderOgImage } from "@/lib/og";
import { postSlug, postStaticParams } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return postStaticParams();
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const post = allPosts.find((entry) => postSlug(entry) === slug);
  if (!post) notFound();

  return renderOgImage({
    title: post.title,
    description: post.summary,
    label: "Writing",
    meta: formatDate(post.publishedAt),
  });
}
