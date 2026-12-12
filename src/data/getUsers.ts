import { arr1 } from "./arr1";
import { arr2 } from "./arr2";
import { arr3 } from "./arr3";
import { arr4 } from "./arr4";
import type { User } from "../types/user";

export function getUsers(): User[] {
  const arr = arr1.map((e) => {
    const a2 = arr2.find((el) => el.id === e.id);
    const a3 = arr3.find((el) => el.id === e.id);
    const a4 = arr4.find((el) => el.id === e.id);

    return { ...e, ...a2, ...a3, ...a4 };
  });

  return arr as User[];
}