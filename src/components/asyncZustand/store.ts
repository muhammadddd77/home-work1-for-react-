import { create } from "zustand";
import axios from "axios";
import type { Todo, TodoData } from "./types";

export const API = "https://to-dos-api.softclub.tj/api/todos";

type TodoStore = {
  data: Todo[];
  getTodo: () => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
  editTodo: (id: number, todo: TodoData) => Promise<void>;
  addTodo: (formData: FormData) => Promise<void>;
};

export const useAsyncZustand = create<TodoStore>((set, get) => ({
  data: [],

  getTodo: async () => {
    try {
      const { data } = await axios.get(API);
      set({ data: data.data });
    } catch (error) {
      console.log(error);
    }
  },

  deleteTodo: async (id) => {
    try {
      await axios.delete(API + "/" + id);
      await get().getTodo();
    } catch (error) {
      console.log(error);
    }
  },

  editTodo: async (id, todo) => {
    try {
      await axios.put(API + "/" + id, todo);
      await get().getTodo();
    } catch (error) {
      console.log(error);
    }
  },

 addTodo: async (formData) => {
  try {
    await axios.post(API, formData);
    await get().getTodo();
  } catch (error) {
    console.error(error);
  }
},
}));