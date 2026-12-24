import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import PostCard from "@/components/PostCard";
import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";
import SkillList from "@/components/SkillList";
import T from "@/i18n/T";
import { getDb } from "@/lib/db";
import Hero from "./Hero";

const Page = async () => {
  const { posts, projects } = await getDb();

  return (
    <>
      <Hero />

      <section className="section">
        <SectionTitle kicker="01 — Selected work" title="Things I’ve" serif="been building" text="Learning projects and concepts. Each one taught me something specific." />

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <div key={project.id} className="reveal md:even:pt-24">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-surface">
        <SectionTitle kicker="02 — Toolkit" title="What I work" serif="with, and keep learning" text="No percentages. These are the tools I practise with in real projects." />
        <SkillList />
      </section>

      <section className="section">
        <SectionTitle kicker="03 — Notes" title="Latest from" serif="the blog" text="Short write-ups of what I learn while building." />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <div key={post.slug} className="reveal md:even:pt-16">
              <PostCard post={post} />
            </div>
          ))}
        </div>

        <Link href="/blog" className="btn mt-10">
          <T>Read the blog</T>
        </Link>
      </section>

      <ContactCta />
    </>
  );
};

export default Page;
