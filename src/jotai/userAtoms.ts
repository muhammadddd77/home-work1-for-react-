import { atom } from "jotai";
import { getUsers } from "../data/getUsers";

export const usersAtom = atom(getUsers());