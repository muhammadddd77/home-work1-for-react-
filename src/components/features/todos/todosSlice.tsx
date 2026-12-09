import { createSlice } from "@reduxjs/toolkit";
import type { Todo } from "../../../types/todo";
import type { User } from "../../../types/user";
import { getTodoById, getTodos, getUsers } from "./api/todosApi";

interface TodosState {
  data: Todo[];
  users: User[];
  todoInfo: Todo | null;
  isLoading: boolean;
  isDeleting: boolean;
  searchInp: string;
}

const initialState: TodosState = {
  data: [],
  users: [],
  todoInfo: null,
  isLoading: false,
  isDeleting: false,
  searchInp: "",
};

export const todosSlice = createSlice({
  name: "todos",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getTodos.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(getTodos.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.data = action.payload.data;
        }
      })

      .addCase(getTodos.rejected, (state) => {
        state.isLoading = false;
      })

      .addCase(getUsers.fulfilled, (state, action) => {
        if (action.payload) {
          state.users = action.payload;
        }
      })

      .addCase(getTodoById.fulfilled, (state, action) => {
        if (action.payload) {
          state.todoInfo = action.payload;
        }
      })

      .addCase(getTodoById.pending, (state) => {
        state.todoInfo = null;
      });
  },
});

export default todosSlice.reducer
