import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Todo, NewTodo } from "../../../types/todo";
import axios from "axios";

export const api = "https://to-dos-api.softclub.tj/api/todos";

interface TodosState {
  data: Todo[];
  isLoading: boolean;
  isDeleting: boolean;
  searchInp: string;
}

const initialState: TodosState = {
  data: [],
  isLoading: false,
  isDeleting: false,
  searchInp: "",
};

export const addTodos = createAsyncThunk("todos/addTodos", async (todo: NewTodo, { dispatch }) => {
  try {
    const formData = new FormData();
    formData.append("name", todo.name);
    formData.append("description", todo.description);
    formData.append("images", todo.image);

    await axios.post(api, formData);
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const deleteTodos = createAsyncThunk("todos/deleteTodos", async (id: number, { dispatch }) => {
  try {
    await axios.delete(api + "/" + id);
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
})

export const editTodos = createAsyncThunk("todos/editTodos", async (todo: Todo, { dispatch }) => {
  try {
    await axios.put(api + "/" + todo.id, todo);
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const getTodos = createAsyncThunk("todos/getTodos", async () => {
  try {
    const { data } = await axios.get(api);
    return data;
  } catch (error) {
    console.error(error);
  }
});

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
  },
});

export default todosSlice.reducer