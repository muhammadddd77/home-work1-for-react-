import { create } from "zustand";
import type { User } from "@/types/users";

type UserStore = {
  users: User[];
  addUser: (user: User) => void;
  deleteUser: (id: number) => void;
  editUser: (id: number, updatedUser: User) => void;
};

export const useLocalUsers = create<UserStore>((set, get) => ({
  users: [],

  addUser: (user) =>
    set({ users: [...get().users, user] }),

  deleteUser: (id) =>
    set({ users: get().users.filter((user) => user.id !== id) }),

  editUser: (id, updatedUser) =>
    set({
      users: get().users.map((user) =>
        user.id === id ? updatedUser : user
      ),
    }),
}));