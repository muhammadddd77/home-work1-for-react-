import { readFile } from "node:fs/promises";
import path from "node:path";

export type Project = {
  id: number | string;
  slug: string;
  title: string;
  image: string;
  description: string;
  features: string;
  tags: string[];
};

export type Post = {
  id: number | string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  minutes: number;
};

type Db = {
  projects: Project[];
  posts: Post[];
  skills: { id: number | string; name: string; items: string[] }[];
  marquee: { id: number | string; name: string }[];
  path: { id: number | string; title: string; text: string }[];
  cards: { id: number | string; number: string; title: string; text: string }[];
};

export const getDb = async (): Promise<Db> => {
  const file = await readFile(path.join(process.cwd(), "db.json"), "utf8");
  return JSON.parse(file);
};

export const getProject = async (slug: string) => {
  const { projects } = await getDb();
  return projects.find((project) => project.slug === slug);
};
