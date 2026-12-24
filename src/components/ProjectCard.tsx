import T from "@/i18n/T";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/db";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link href={`/projects/${project.slug}`} scroll={false} className="group block">
      <div className="cover">
        <Image src={project.image} alt={project.title} width={1200} height={800} loading="eager" className="cover-image" />
      </div>
      <p className="mt-5 font-mono text-xs text-accent">0{project.id}</p>
      <h3 className="project-title"><T>{project.title}</T></h3>
      <p className="mt-3 text-soft"><T>{project.description}</T></p>
      <p className="mt-3 font-mono text-xs text-muted"><T>{project.features}</T></p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
};

export default ProjectCard;
