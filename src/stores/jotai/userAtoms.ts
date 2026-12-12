import { atom } from "jotai";
import type { User } from "../../types/user";
import { getUsers } from "../../data/getUsers";

export const usersAtom = atom<User[]>([])

export const getUsersAtom = atom(null, (_get, set) => {
  set(usersAtom, getUsers());
});

export const addUserAtom = atom(null, (get, set, user: User) => {
  set(usersAtom, [...get(usersAtom), user])
});

export const editUserAtom = atom( null,
  (get, set, { id, user }: { id: number; user: User }) => {
    set(
      usersAtom,
      get(usersAtom).map((e) => (e.id === id ? { ...user, id } : e)),
    );
  },
);

export const deleteUserAtom = atom(null, (get, set, id: number) => {
  set(
    usersAtom,
    get(usersAtom).filter((e) => e.id !== id),
  );
});
