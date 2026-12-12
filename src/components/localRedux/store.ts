import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./todoSlice";
import asyncTodoReducer from "../asyncRedux/todoSlice";

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    asyncTodo: asyncTodoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;