export type Todo = {
  id: number;
  name: string;
  description: string;
  userId: number;
  images: {
    id: number;
    url: string;
  }[];
};

export type TodoData = {
  name: string;
  description: string;
  userId: number;
};