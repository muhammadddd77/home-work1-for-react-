import { create } from "zustand";
import axios from "axios";

export const API = "https://6ace4258f338359cf1c3582c.mockapi.io/todo";

export type ApiUser = {
  id: string;
  name: string;
  city: string;
  phone: string;
  age: number;
};

type UserData = {
  name: string;
  city: string;
  phone: string;
  age: number;
};

type UserStore = {
  dataList: ApiUser[];
  getData: () => Promise<void>;
  addData: (user: UserData) => Promise<void>;
  editData: (id: string, user: UserData) => Promise<void>;
  deleteData: (id: string) => Promise<void>;
};

export const useApiUsers = create<UserStore>((set, get) => ({
  dataList: [],

  getData: async () => {
    try {
      const { data } = await axios.get(API);
      set({ dataList: data });
    } catch (error) {
      console.log(error);
    }
  },

  addData: async (user) => {
    try {
      await axios.post(API, user);
      get().getData();
    } catch (error) {
      console.log(error);
    }
  },

  editData: async (id, user) => {
    try {
      await axios.put(API + "/" + id, user);
      get().getData();
    } catch (error) {
      console.log(error);
    }
  },

  deleteData: async (id) => {
    try {
      await axios.delete(API + "/" + id);
      get().getData();
    } catch (error) {
      console.log(error);
    }
  },
}));