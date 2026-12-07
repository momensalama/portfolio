import { notFound } from "next/navigation";
import { writingPageCount } from "@/lib/posts";
import { getWritingMetadata, WritingIndex } from "../../writing-index";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // Next's static export requires at least one path for a parameterized page.
  // Page 1 is an alias with /blog as its canonical URL.
  return Array.from({ length: writingPageCount() }, (_, index) => ({
    page: String(index + 1),
  }));
}

async function readPage(params: Props["params"]) {
  const { page } = await params;
  const number = Number(page);

  if (!Number.isInteger(number) || number < 1 || number > writingPageCount() || String(number) !== page) {
    notFound();
  }

  return number;
}

export async function generateMetadata({ params }: Props) {
  return getWritingMetadata(await readPage(params));
}

export default async function PaginatedWriting({ params }: Props) {
  return <WritingIndex page={await readPage(params)} />;
}
