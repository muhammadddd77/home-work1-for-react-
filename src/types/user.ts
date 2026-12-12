export type User = {
  id: number;
  name: string;
  address: string;
  surname: string;
  city: string;
  age: number;
  lang: string;
  job: string;
  gender: string;
};

export type UserForm = Omit<User, "id">