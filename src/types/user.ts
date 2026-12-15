export type User = {
  id: number;
  name: string;
  age: number;
  birthYear?: number;
  status: boolean;
  createdAt: string;
};

export type UserInput = {
  name: string;
  age: number;
  birthYear: number;
  status: boolean;
};

export type UsersResponse = {
  data: User[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};