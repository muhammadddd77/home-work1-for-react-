import T from "@/i18n/T";
import Link from "next/link";

const ContactCta = () => {
  return (
    <section className="section">
      <div className="reveal cta">
        <p className="font-mono text-xs tracking-widest uppercase"><T>Have an idea or a junior role?</T></p>
        <h2 className="mt-4 font-display text-3xl font-extrabold lg:text-7xl"><T>Let’s build</T></h2>
        <p className="font-serif text-5xl italic lg:text-8xl"><T>something together.</T></p>
        <Link href="/contact" className="btn mt-8 bg-ink text-paper">
          <T>Start a conversation</T>
        </Link>
      </div>
    </section>
  );
};

export default ContactCta;
