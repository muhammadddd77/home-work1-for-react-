import T, { Translated } from "@/i18n/T";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";

export const dynamicParams = false;

export async function generateStaticParams() {
  const { posts } = await getDb();
  return posts.map((post) => ({ slug: post.slug }));
}

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const { posts } = await getDb();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const { default: Content } = await import(`../../../../content/blog/${slug}.mdx`);
  const { default: ContentRu } = await import(`../../../../content/blog/ru/${slug}.mdx`);

  return (
    <article className="section mx-auto max-w-3xl">
      <Link href="/blog" className="text-muted hover:text-accent">
        <T>← All posts</T>
      </Link>
      <p className="kicker mt-8">
        {post.category} · <T>Draft</T> · {post.minutes} <T>min read</T>
      </p>
      <h1 className="mt-4 detail-title"><T>{post.title}</T></h1>
      <div className="mt-8">
        <Translated en={<Content />} ru={<ContentRu />} />
      </div>
    </article>
  );
};

export default Page;
