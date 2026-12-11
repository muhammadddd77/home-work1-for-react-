import { atom } from "jotai";

export type Person = {
  id: number;
  name: string;
  age: number;
};

export const peopleAtom = atom<Person[]>([
  { id: 1, name: "Ali", age: 20 },
  { id: 2, name: "Ahmad", age: 22 },
]);