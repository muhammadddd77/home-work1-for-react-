import Window from "@/components/Window";
import T from "@/i18n/T";
import Image from "next/image";
import Link from "next/link";
import { getDb } from "@/lib/db";
import Terminal from "./Terminal";

const code = `const muhammad = {
  role: "Junior Frontend",
  city: "Dushanbe",
  stack: ["React", "TS", "Next"],
  learning: true,
};`;

const Hero = async () => {
  const { marquee } = await getDb();

  return (
    <>
      <section className="hero">
        <div className="glow -top-40 -right-40 size-96 lg:size-[900px]" />

        <div>
          <p className="tag inline-block animate-rise">
            <span className="online-dot" />
            <T>Available for opportunities</T>
          </p>

          <h1 className="hero-title mt-6">
            <span className="block animate-rise"><T>I build</T></span>
            <span className="hero-accent delay-1"><T>interfaces</T></span>
            <span className="block animate-rise delay-2"><T>that feel</T></span>
            <span className="block animate-rise delay-3 lg:pl-32"><T>alive.</T></span>
          </h1>

          <div className="animate-rise delay-3">
            <p className="kicker mt-8"><T>Junior Frontend Developer</T></p>
            <p className="mt-4 max-w-md text-lg text-soft">
              <T>I’m Muhammad Ganiev. I enjoy learning, building projects and solving problems in the browser, and getting a little better with every one.</T>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/projects" className="btn-accent">
                <T>View projects</T>
              </Link>
              <Link href="/contact" className="btn">
                <T>Contact me</T>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-photo delay-1">
          <Window title="muhammad.tsx">
            <Image src="/images/me/desk.webp" alt="Muhammad Ganiev" width={1254} height={1254} preload className="w-full" />
          </Window>
          <div className="sphere absolute -right-4 -top-6 size-16" />
          <pre className="code-card">{code}</pre>
        </div>
      </section>

      <Terminal />

      <div className="mt-16 overflow-hidden border-y border-line py-8">
        <div className="flex w-max animate-marquee">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={index} className="marquee-item">
              <span className="size-2 bg-accent" />
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
