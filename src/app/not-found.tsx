import T from "@/i18n/T";
import Link from "next/link";

const NotFound = () => {
  return (
    <section className="section lost">
      <div className="glow top-0 size-[600px]" />
      <p className="kicker animate-rise"><T>Error 404</T></p>
      <h1 className="lost-number delay-1">
        4
        <span className="sphere inline-block size-20 lg:size-44" />
        4
      </h1>
      <p className="lost-text delay-2"><T>This page got lost.</T></p>
      <div className="lost-buttons delay-3">
        <Link href="/" className="btn-accent">
          <T>Back home</T>
        </Link>
        <Link href="/projects" className="btn">
          <T>View projects</T>
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
