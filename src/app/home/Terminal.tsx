"use client";

import Window from "@/components/Window";
import { useState } from "react";
import T from "@/i18n/T";

const commands: Record<string, string> = {
  help: "Commands: about, skills, projects, contact, clear",
  about: "Muhammad Ganiev, junior frontend developer from Dushanbe.",
  skills: "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS",
  projects: "Debt Tracker, GreenShop, Todo Application, Student Management, Shokir Cargo, Instagram Clone",
  contact: "github.com/muhammadddd77",
};

const buttons = [...Object.keys(commands), "clear"];

const Terminal = () => {
  const [history, setHistory] = useState(["help"]);
  const [value, setValue] = useState("");

  const run = (command: string) => {
    if (command === "clear") {
      setHistory([]);
    } else if (command) {
      setHistory([...history, command]);
    }

    setValue("");
  };

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(value.trim().toLowerCase());
  };

  return (
    <section className="section pb-0">
      <p className="kicker">
        <T>Try the terminal</T>
      </p>

      <Window title="muhammad@dushanbe: ~" className="mt-6">
        <div className="terminal-body">
          {history.map((command, index) => (
            <div key={index}>
              <p className="text-success">$ {command}</p>
              <p className="text-soft">
                <T>{buttons.includes(command) ? commands[command] : "Command not found. Type help"}</T>
              </p>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex gap-2">
            <span className="text-success">$</span>
            <input value={value} onChange={(event) => setValue(event.target.value)} aria-label="Terminal command" placeholder="help" className="terminal-input" />
          </form>
        </div>

        <div className="terminal-buttons">
          {buttons.map((button) => (
            <button key={button} onClick={() => run(button)} className="terminal-button">
              {button}
            </button>
          ))}
        </div>
      </Window>
    </section>
  );
};

export default Terminal;
