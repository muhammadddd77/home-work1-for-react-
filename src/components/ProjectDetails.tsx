import T from "@/i18n/T";
import Image from "next/image";
import type { Project } from "@/lib/db";

const ProjectDetails = ({ project }: { project: Project }) => {
  return (
    <div>
      <Image src={project.image} alt={project.title} width={1200} height={800} loading="eager" className="w-full rounded-3xl border border-line" />
      <h1 className="mt-6 detail-title"><T>{project.title}</T></h1>
      <p className="mt-4 text-lg text-soft"><T>{project.description}</T></p>
      <p className="mt-4 font-mono text-sm text-accent"><T>{project.features}</T></p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetails;
