export interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  userId: number | null;
  owner: {
    id: number;
    name: string;
  } | null;
  images: {
    id: number;
    url: string;
  }[];
}

export interface TodosResponse {
  data: Todo[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface NewTodo {
  name: string;
  description: string;
  image: File;
  userId: number;
  priority: "low" | "medium" | "high";
  dueDate?: string;
}