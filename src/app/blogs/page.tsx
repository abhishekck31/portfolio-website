import BlurFade from "@/components/magicui/blur-fade";
import { getBlogPosts } from "@/data/blog";
import Link from "next/link";

export const metadata = {
  title: "Blogs",
  description: "My thoughts on software development, life, and more.",
};

const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section>
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="mb-10 font-serif text-[clamp(40px,8vw,56px)] font-medium leading-[1.05] tracking-[-0.02em]">
          Writing
        </h1>
      </BlurFade>
      {posts
        .sort((a, b) => {
          if (
            new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
          ) {
            return -1;
          }
          return 1;
        })
        .map((post, id) => (
          <BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05} key={post.slug}>
            <Link
              className="row flex items-baseline justify-between gap-4 border-b border-border py-4"
              href={
                post.slug === "things-to-know-before-starting-with-dsa-in-java" ? "/resources/dsa-introduction.html" :
                post.slug === "programming-fundamentals-foundations" ? "/resources/programming-fundamentals.html" :
                post.slug === "time-and-space-complexity" ? "/resources/complexity-blog-post.html" :
                `/blogs/${post.slug}`
              }
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="m-0 font-serif text-[21px] leading-snug">{post.metadata.title}</p>
                <p className="m-0 text-sm text-muted-foreground">
                  {post.metadata.publishedAt}
                </p>
              </div>
              <span className="arw text-brand" aria-hidden="true">
                →
              </span>
            </Link>
          </BlurFade>
        ))}
    </section>
  );
}
