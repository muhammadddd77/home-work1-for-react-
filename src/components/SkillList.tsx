import T from "@/i18n/T";
import { getDb } from "@/lib/db";

const SkillList = async () => {
  const { skills } = await getDb();

  return (
    <div className="mt-12">
      {skills.map((category, index) => (
        <div key={category.name} className="reveal group skill-row">
          <span className="w-12 font-mono text-xs text-accent">0{index + 1}</span>
          <h3 className="skill-name"><T>{category.name}</T></h3>
          <div className="flex flex-wrap gap-3 md:w-1/2">
            {category.items.map((item) => (
              <span key={item} className="tag">
                <span className="skill-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillList;
