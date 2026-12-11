import { atom } from "jotai";
import { atomWithRefresh } from "jotai/utils";
import axios from "axios";

export type Todo = {
  id: number;
  name: string;
  description: string;
  userId: number;
  priority?: string;
  dueDate?: string | null;
  isCompleted?: boolean;
  images?: {
    id: number;
    url: string;
  }[];
};

export type User = {
  id: number;
  name: string;
  age: number;
  status: boolean;
};

const api = "https://to-dos-api.softclub.tj/api/todos";
const usersApi = "https://to-dos-api.softclub.tj/api/users";

export const getDataAtom = atomWithRefresh(async () => {
  try {
    const { data } = await axios.get(api);
    return data;
  } catch (error) {
    console.log(error);
  }
});

export const getUsersAtom = atomWithRefresh(async () => {
  try {
    const { data } = await axios.get(usersApi);
    return data;
  } catch (error) {
    console.log(error);
  }
});

export const deleteDataAtom = atom(null, async (_get, _set, id: number) => {
  try {
    await axios.delete(api + "/" + id);
  } catch (error) {
    console.log(error);
    throw error;
  }
});

export const addDataAtom = atom(null, async (_get, _set, name: string, description: string, image: File, userId: number) => {
  try {
    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("userId", String(userId));
    formData.append("images", image);

    await axios.post(api, formData);
  } catch (error) {
    console.log(error);
    throw error;
  }
});

export const editDataAtom = atom(null, async (_get, _set, id: number, name: string, description: string, userId: number, priority: string, dueDate: string | null) => {
  try {
    await axios.put(api + "/" + id, {
      name: name,
      description: description,
      userId: userId,
      priority: priority,
      dueDate: dueDate,
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
});