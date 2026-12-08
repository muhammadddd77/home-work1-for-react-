export interface User {
  id: number;
  name: string;
  age: number;
}

export interface UsersResponse {
  data: User[];
}

export type UserForm = Omit<User, "id">;