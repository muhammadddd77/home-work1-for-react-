import T from "@/i18n/T";
import { notFound } from "next/navigation";
import Modal from "@/components/Modal";
import ProjectDetails from "@/components/ProjectDetails";
import { getProject } from "@/lib/db";

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <Modal>
      <ProjectDetails project={project} />
      <a href={`/projects/${project.slug}`} className="btn-accent mt-6">
        <T>Open full page</T>
      </a>
    </Modal>
  );
};

export default Page;
