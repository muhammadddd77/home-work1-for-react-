import SectionTitle from "@/components/SectionTitle";
import Window from "@/components/Window";
import T from "@/i18n/T";
import Image from "next/image";
import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import { getDb } from "@/lib/db";

const Page = async () => {
  const { cards, path, skills } = await getDb();

  return (
    <>
      <section className="section about-hero">
        <div className="glow -top-40 -left-60 size-96 lg:size-[800px]" />

        <div className="about-photo">
          <div className="orbit top-1/2 -left-[15%] h-1/3 w-[130%]" />
          <Image src="/images/me/cafe.webp" alt="Muhammad Ganiev" width={972} height={972} preload className="about-avatar" />
          <div className="sphere absolute -left-2 top-4 size-16" />
        </div>

        <div className="animate-rise delay-1">
          <p className="kicker"><T>About me</T></p>
          <h1 className="hero-title mt-4"><T>Hi, I’m</T></h1>
          <p className="serif text-7xl lg:text-9xl"><T>Muhammad.</T></p>
          <p className="mt-6 max-w-lg text-xl text-soft">
            <T>I’m a junior frontend developer. I enjoy learning, building projects and getting a little better with every one.</T>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn-accent">
              <T>My projects</T>
            </Link>
            <Link href="/skills" className="btn">
              <T>My skills</T>
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <SectionTitle kicker="How I work" title="Step by step," serif="every single day." />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div key={card.number} className="reveal group about-card">
              <p className="about-number">{card.number}</p>
              <h3 className="mt-8 font-display text-2xl font-bold"><T>{card.title}</T></h3>
              <p className="mt-3 text-muted"><T>{card.text}</T></p>
            </div>
          ))}
        </div>
      </section>

      <section className="section grid items-center gap-12 lg:grid-cols-2">
        <Window title="dushanbe.jpg" className="reveal mx-auto w-full max-w-md">
          <Image src="/images/me/dushanbe.webp" alt="Muhammad Ganiev in a park" width={800} height={1000} className="w-full" />
        </Window>

        <div className="reveal">
          <p className="kicker"><T>Outside the code</T></p>
          <h2 className="heading"><T>I’m from</T></h2>
          <p className="heading-serif"><T>Dushanbe.</T></p>
          <p className="mt-6 max-w-md text-lg text-soft"><T>My goal is to become an independent developer and get my first Junior Frontend job.</T></p>
        </div>
      </section>

      <section className="section">
        <SectionTitle kicker="My path" title="How I got" serif="to Next.js." />

        <div className="mt-12">
          {path.map((step) => (
            <div key={step.id} className="reveal path-step">
              <span className="path-dot" />
              <h3 className="font-display text-xl font-bold lg:text-3xl"><T>{step.title}</T></h3>
              <p className="mt-2 text-muted"><T>{step.text}</T></p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-surface">
        <SectionTitle kicker="My toolbox" title="Tools I" serif="practise with." />

        <div className="reveal mt-10 flex flex-wrap gap-3">
          {skills.flatMap((category) =>
            category.items.map((item) => (
              <span key={category.name + item} className="tag text-base">
                {item}
              </span>
            )),
          )}
        </div>
      </section>

      <ContactCta />
    </>
  );
};

export default Page;
