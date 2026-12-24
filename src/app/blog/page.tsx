import T from "@/i18n/T";
import PostCard from "@/components/PostCard";
import { getDb } from "@/lib/db";

const Page = async () => {
  const { posts } = await getDb();

  return (
    <section className="section">
      <p className="kicker"><T>Blog</T></p>
      <h1 className="hero-title mt-4"><T>Notes from</T></h1>
      <p className="serif text-6xl lg:text-8xl"><T>my learning.</T></p>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {posts.map((post) => (
          <div key={post.slug} className="reveal">
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Page;
