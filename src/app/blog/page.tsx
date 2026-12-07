import { getWritingMetadata, WritingIndex } from "./writing-index";

export const metadata = getWritingMetadata(1);

export default function BlogPage() {
  return <WritingIndex page={1} />;
}
