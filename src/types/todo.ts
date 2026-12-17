export type Todo = {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  owner: { id: number; name: string } | null;
  images: { id: number; url: string }[];
};

export type User = {
  id: number;
  name: string;
};

export type Page<T> = {
  data: T[];
  page: number;
  totalPages: number;
};

export type TodoBody = {
  name: string;
  description: string;
  priority: string;
  dueDate: string | null;
  userId: number;
  isCompleted: boolean;
};