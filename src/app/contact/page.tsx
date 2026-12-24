"use client";

import T from "@/i18n/T";
import { useState } from "react";
import { saveMessage } from "./actions";

const Page = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      await saveMessage(new FormData(form));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section grid gap-12 lg:grid-cols-2">
      <div className="animate-rise">
        <p className="kicker"><T>Contact</T></p>
        <h1 className="mt-4 font-display text-4xl font-extrabold lg:text-7xl"><T>Let’s talk</T></h1>
        <p className="font-serif text-4xl text-accent italic lg:text-7xl"><T>about your idea.</T></p>
        <p className="mt-6 max-w-md text-lg text-soft"><T>Have a project or a junior role? Write to me.</T></p>
        <a href="https://github.com/muhammadddd77" target="_blank" className="btn mt-8">
          GitHub ↗
        </a>
      </div>

      <form onSubmit={handleSubmit} className="animate-rise space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm text-muted"><T>Name</T></span>
          <input name="name" required className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-muted"><T>Email</T></span>
          <input name="email" type="email" required className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-muted"><T>Message</T></span>
          <textarea name="message" rows={5} required className="field" />
        </label>
        <button disabled={status === "sending"} className="btn-accent">
          <T>{status === "sending" ? "Sending..." : "Send message"}</T>
        </button>
        {status === "success" && <p className="text-success"><T>Message sent. Thank you!</T></p>}
        {status === "error" && <p className="text-accent"><T>Message was not sent. Try again.</T></p>}
      </form>
    </section>
  );
};

export default Page;
