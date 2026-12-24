import T from "@/i18n/T";
import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/db";

const PostCard = ({ post }: { post: Post }) => {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="cover">
        <Image src={`/images/blog/${post.slug}.svg`} alt={post.category} width={1200} height={800} className="cover-image" />
      </div>
      <span className="tag mt-5 inline-block">{post.category}</span>
      <h3 className="post-title"><T>{post.title}</T></h3>
      <p className="mt-3 text-muted"><T>{post.excerpt}</T></p>
      <p className="mt-3 font-mono text-xs text-muted"><T>Draft</T> · {post.minutes} <T>min read</T></p>
    </Link>
  );
};

export default PostCard;
