import { create } from "zustand";
import type { User, UserForm } from "../types/user";
import { getUsers } from "../data/getUsers";

type UserStore = {
  data: User[];
  addUser: (user: User) => void;
  editUser: (id: number, user: UserForm) => void;
  deleteUser: (id: number) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  data: getUsers(),

  addUser: (user) =>
    set((state) => ({
      data: [...state.data, user],
    })),

  editUser: (id, user) =>
    set((state) => ({
      data: state.data.map((e) =>
        e.id === id ? { ...e, ...user } : e
      ),
    })),

  deleteUser: (id) =>
    set((state) => ({
      data: state.data.filter((e) => e.id !== id),
    })),
}));