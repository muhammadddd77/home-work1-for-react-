import { Link } from "react-router-dom";
import { Zap, Database, Atom, ArrowUpRight, Code2, Layers, CheckCircle2,} from "lucide-react";

const crudCards = [
  {
    title: "Zustand Local",
    description: "Локальный CRUD с использованием Zustand.",
    category: "ZUSTAND",
    type: "LOCAL",
    path: "/zustand/local",
    icon: Zap,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "hover:border-blue-500/50",
  },
  {
    title: "Zustand Async",
    description: "Асинхронный CRUD с использованием API.",
    category: "ZUSTAND",
    type: "ASYNC",
    path: "/zustand/async",
    icon: Zap,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "hover:border-blue-500/50",
  },
  {
    title: "Redux Local",
    description: "Локальный CRUD с Redux Toolkit.",
    category: "REDUX TOOLKIT",
    type: "LOCAL",
    path: "/redux/local",
    icon: Database,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "hover:border-purple-500/50",
  },
  {
    title: "Redux Async",
    description: "Асинхронный CRUD с Redux Toolkit и API.",
    category: "REDUX TOOLKIT",
    type: "ASYNC",
    path: "/redux/async",
    icon: Database,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "hover:border-purple-500/50",
  },
  {
    title: "Jotai Local",
    description: "Локальный CRUD с использованием Jotai.",
    category: "JOTAI",
    type: "LOCAL",
    path: "/jotai/local",
    icon: Atom,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    border: "hover:border-teal-500/50",
  },
  {
    title: "Jotai Async",
    description: "Асинхронный CRUD с Jotai и API.",
    category: "JOTAI",
    type: "ASYNC",
    path: "/jotai/async",
    icon: Atom,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    border: "hover:border-teal-500/50",
  },
];

function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <Layers size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold">StateLab</h2>
              <p className="text-xs text-slate-400">
                React State Management
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-slate-800 px-4 py-2 text-sm text-slate-400 sm:flex">
            <Code2 size={16} />
            React + TypeScript
          </div>

        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16">

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          <CheckCircle2 size={16} />
          6 CRUD Implementations
        </div>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Learn React State
          <span className="text-blue-500"> Management</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          Изучай и сравнивай три популярных способа управления
          состоянием в React. Шесть практических реализаций
          CRUD от простого к сложному.
        </p>

        {/* Statistics */}
        <div className="mt-10 flex flex-wrap gap-8">

          <div>
            <h3 className="text-3xl font-bold">3</h3>
            <p className="mt-1 text-sm text-slate-500">
              State Libraries
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">6</h3>
            <p className="mt-1 text-sm text-slate-500">
              CRUD Projects
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">2</h3>
            <p className="mt-1 text-sm text-slate-500">
              CRUD Types
            </p>
          </div>

        </div>

      </section>

      {/* CRUD Cards */}
      <section className="mx-auto max-w-7xl px-5 pb-20">

        <div className="mb-7">
          <h2 className="text-2xl font-bold">
            Choose Your Project
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Выбери технологию и начни практиковаться.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {crudCards.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={item.path}
                className={`group rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:bg-slate-900 ${item.border}`}
              >

                <div className="flex items-start justify-between">

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg} ${item.color}`}>
                    <Icon size={25} />
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />

                </div>

                <div className="mt-7">

                  <div className="flex items-center gap-2">

                    <span className="text-xs font-semibold tracking-wider text-slate-500">
                      {item.category}
                    </span>

                    <span className="rounded-md bg-slate-800 px-2 py-1 text-[10px] font-semibold text-slate-300">
                      {item.type}
                    </span>

                  </div>

                  <h3 className="mt-3 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>

                </div>

                <div className={`mt-6 flex items-center gap-2 text-sm font-medium ${item.color}`}>
                  Open Project
                  <ArrowUpRight size={16} />
                </div>

              </Link>
            );
          })}

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row">

          <p>StateLab — React Learning Project</p>

          <p>Built with React, TypeScript & Tailwind CSS</p>

        </div>
      </footer>

    </main>
  );
}

export default Home;