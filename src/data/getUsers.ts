import { arr1 } from "./arr1";
import { arr2 } from "./arr2";
import { arr3 } from "./arr3";
import { arr4 } from "./arr4";
import type { User } from "../types/user";

export const getUsers = (): User[] => {
  return arr1.map((user) => ({
    ...user,
    ...arr2.find((e) => e.id === user.id)!,
    ...arr3.find((e) => e.id === user.id)!,
    ...arr4.find((e) => e.id === user.id)!,
  }))
}