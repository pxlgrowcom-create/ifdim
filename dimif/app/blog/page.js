import BlogClient from "./BlogClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = pageMeta("blog");

export default function BlogPage() {
  return (
    <>
      <BlogClient />
      <SeoText page="blog" />
    </>
  );
}
