import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../types/user";
import { getUsers as getInitialUsers } from "../../data/getUsers";

type UserState = {
  users: User[];
};

const initialState: UserState = {
  users: [],
};

const userSlice = createSlice({
  name: "users",
  initialState,

  reducers: {
    getUsers: () => ({
      users: getInitialUsers(),
    }),

    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },

    editUser: (state, action: PayloadAction<{ id: number; user: User }>) => {
      state.users = state.users.map((e) =>
        e.id === action.payload.id ? { ...action.payload.user, id: e.id } : e,
      );
    },

    deleteUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter((e) => e.id !== action.payload);
    },
  },
});

export const { getUsers, addUser, editUser, deleteUser } = userSlice.actions;

export default userSlice.reducer;
