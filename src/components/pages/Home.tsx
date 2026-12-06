import { Link } from "react-router";
import { Database, Cloud, ArrowUpRight, Code2 } from "lucide-react";

const Home = () => {
  return (
    <div className="space-y-10 pb-10">

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 to-blue-950 p-8 sm:p-14 text-white shadow-xl">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-2 text-blue-300 text-sm font-medium">
            <Code2 size={18} />
            REACT DEVELOPMENT
          </div>

          <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight">
            Welcome to <span className="text-blue-400">CRUD App</span>
          </h1>

          <p className="mt-5 max-w-xl text-slate-400 leading-7">
            Practice React, Zustand and Axios. Manage your users with local
            state and real API requests.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">
              React
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">
              Zustand
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">
              Axios
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">
              TypeScript
            </span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-900">My Projects</h2>
        <p className="mt-2 text-slate-500">
          Choose a project to get started.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <Link
          to="/local-crud"
          className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Database size={28} />
            </div>

            <ArrowUpRight className="text-slate-400 transition group-hover:text-blue-600 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>

          <h3 className="mt-7 text-2xl font-bold text-slate-900">
            Local CRUD
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Manage users locally using Zustand. Practice adding, editing,
            deleting and displaying data.
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
            <span className="text-sm font-semibold text-blue-600">
              Zustand · Local State
            </span>
            <span className="text-sm font-semibold text-slate-700 group-hover:text-blue-600">
              Open Project →
            </span>
          </div>
        </Link>

        <Link
          to="/mockapi-crud"
          className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Cloud size={28} />
            </div>

            <ArrowUpRight className="text-slate-400 transition group-hover:text-indigo-600 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>

          <h3 className="mt-7 text-2xl font-bold text-slate-900">
            MockAPI CRUD
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Work with server data using Axios, REST API and asynchronous
            operations.
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
            <span className="text-sm font-semibold text-indigo-600">
              Axios · REST API
            </span>
            <span className="text-sm font-semibold text-slate-700 group-hover:text-indigo-600">
              Open Project →
            </span>
          </div>
        </Link>

      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
        <p className="text-sm font-medium text-slate-700">
          Keep Learning. Keep Building.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Build real projects and improve your React development skills.
        </p>
      </div>

    </div>
  );
};

export default Home;