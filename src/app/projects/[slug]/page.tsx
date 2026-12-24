import T from "@/i18n/T";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectDetails from "@/components/ProjectDetails";
import { getDb, getProject } from "@/lib/db";

export const dynamicParams = false;

export async function generateStaticParams() {
  const { projects } = await getDb();
  return projects.map((project) => ({ slug: project.slug }));
}

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <section className="section mx-auto max-w-4xl">
      <Link href="/projects" className="mb-8 inline-block text-muted hover:text-accent">
        <T>← All projects</T>
      </Link>
      <ProjectDetails project={project} />
    </section>
  );
};

export default Page;
