import { create } from "zustand";
import type { User } from "../../types/user";
import { getUsers as getInitialUsers } from "../../data/getUsers";

type UserStore = {
  users: User[];
  getUsers: () => void;
  addUser: (user: User) => void;
  editUser: (id: number, user: User) => void;
  deleteUser: (id: number) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  users: [],

  getUsers: () => set({ users: getInitialUsers() }),

  addUser: (user) =>
    set((state) => ({
      users: [...state.users, user],
    })),

  editUser: (id, user) =>
    set((state) => ({
      users: state.users.map((e) => (e.id === id ? { ...user, id } : e)),
    })),

  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((e) => e.id !== id),
    })),
}));
