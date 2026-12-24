import T from "@/i18n/T";
import ProjectCard from "@/components/ProjectCard";
import { getDb } from "@/lib/db";

export const revalidate = 30;

const Page = async () => {
  const { projects } = await getDb();

  return (
    <section className="section">
      <p className="kicker"><T>Projects</T></p>
      <h1 className="hero-title mt-4"><T>Things I</T></h1>
      <p className="serif text-6xl lg:text-8xl"><T>have built.</T></p>
      <p className="mt-4 font-mono text-xs text-muted"><T>ISR · page built at</T> {new Date().toLocaleTimeString("en-GB")}</p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        {projects.map((project) => (
          <div key={project.id} className="reveal md:even:pt-24">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Page;
