export type Todo = {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  userId: number;
  owner: {
    id: number;
    name: string;
  };
  images: {
    id: number;
    url: string;
  }[];
};

export type TodosResponse = {
  data: Todo[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

export type TodoStatsResponse = {
  total: number;
  completed: number;
  active: number;
  overdue: number;
  byPriority: {
    low: number;
    medium: number;
    high: number;
  };
};