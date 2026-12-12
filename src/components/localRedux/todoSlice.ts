import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Todo } from "./types";

type TodoState = {
  data: Todo[];
};

const initialState: TodoState = {
  data: [
    { id: 1, name: "MUHAMMAD", age: 17 },
    { id: 2, name: "ALI", age: 17 },
  ],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.data = state.data.filter((e) => e.id !== action.payload);
    },

    editTodo: (state, action: PayloadAction<Todo>) => {
      state.data = state.data.map((e) =>
        e.id === action.payload.id ? action.payload : e
      );
    },

    addTodo: (state, action: PayloadAction<Todo>) => {
      state.data = [...state.data, action.payload];
    },
  },
});

export const { deleteTodo, editTodo, addTodo } = todoSlice.actions;

export default todoSlice.reducer