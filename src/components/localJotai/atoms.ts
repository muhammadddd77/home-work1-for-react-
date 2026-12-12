import { atom } from "jotai";
import type { Todo } from "./types";

export const dataAtom = atom<Todo[]>([
  { id: 1, name: "MUHAMMAD", age: 17 },
  { id: 2, name: "ALI", age: 17 },
])