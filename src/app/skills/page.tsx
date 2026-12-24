import T from "@/i18n/T";
import { connection } from "next/server";
import { Suspense } from "react";
import SkillList from "@/components/SkillList";

const SlowSkills = async () => {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return <SkillList />;
};

const Page = () => {
  return (
    <section className="section">
      <p className="kicker"><T>Skills</T></p>
      <h1 className="hero-title mt-4"><T>What I work</T></h1>
      <p className="serif text-6xl lg:text-8xl"><T>with.</T></p>
      <p className="mt-4 font-mono text-xs text-muted"><T>Streaming demo: the list is delayed by 2 seconds on purpose.</T></p>

      <Suspense
        fallback={
          <div className="mt-12 space-y-4">
            <div className="h-20 animate-pulse rounded-3xl bg-raised" />
            <div className="h-20 animate-pulse rounded-3xl bg-raised" />
            <div className="h-20 animate-pulse rounded-3xl bg-raised" />
          </div>
        }
      >
        <SlowSkills />
      </Suspense>
    </section>
  );
};

export default Page;
