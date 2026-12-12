import { createSlice } from "@reduxjs/toolkit";
import type { Todo } from "./types";
import { getData } from "./todosApi";

type TodoState = {
  data: Todo[];
};

const initialState: TodoState = {
  data: [],
};

const todoSlice = createSlice({
  name: "asyncTodo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
      state.data = action.payload;
    });
  },
});

export default todoSlice.reducer;