import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User, UserForm } from "../types/user";
import { getUsers } from "../data/getUsers";

type UserState = {
  data: User[];
};

const initialState: UserState = {
  data: getUsers(),
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.data = [...state.data, action.payload];
    },

    editUser: (state, action: PayloadAction<{ id: number; user: UserForm }>) => {
      state.data = state.data.map((e) =>
        e.id === action.payload.id
          ? { ...e, ...action.payload.user }
          : e
      );
    },

    deleteUser: (state, action: PayloadAction<number>) => {
      state.data = state.data.filter((e) => e.id !== action.payload);
    },
  },
});

export const { addUser, editUser, deleteUser } = userSlice.actions;

export default userSlice.reducer;