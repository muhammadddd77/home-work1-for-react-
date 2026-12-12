import { create } from "zustand";
import type { Todo } from "./types";

type TodoStore = {
  data: Todo[];
  addTodo: (name: string, age: number) => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number, name: string, age: number) => void;
};

export const useLocalZustand = create<TodoStore>((set) => ({
  data: [
    { id: 1, name: "MUHAMMAD", age: 17 },
    { id: 2, name: "ALI", age: 17 },
  ],

  addTodo: (name, age) =>
    set((state) => ({
      data: [...state.data, { id: Date.now(), name, age }],
    })),

  deleteTodo: (id) =>
    set((state) => ({
      data: state.data.filter((e) => e.id !== id),
    })),

  editTodo: (id, name, age) =>
    set((state) => ({
      data: state.data.map((e) =>
        e.id === id ? { ...e, name, age } : e
      ),
    })),
    
}))