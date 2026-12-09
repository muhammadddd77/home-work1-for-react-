import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Todo, NewTodo, TodosResponse } from "../../../../types/todo";
import type { User } from "../../../../types/user";
import axios from "axios";

export const api = "https://to-dos-api.softclub.tj/api/todos";

export const getTodos = createAsyncThunk("todos/getTodos", async () => {
  try {
    const { data } = await axios.get<TodosResponse>(api);
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
});

export const getUsers = createAsyncThunk("todos/getUsers", async () => {
  try {
    const { data } = await axios.get<{ data: User[] }>("https://to-dos-api.softclub.tj/api/users");
    return data.data;
  } catch (error) {
    console.error(error);
  }
});

export const getTodoById = createAsyncThunk("todos/getTodoById", async (id: number) => {
  try {
    const { data } = await axios.get<Todo>(api + "/" + id);
    return data;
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
});

export const deleteByIdTodos = createAsyncThunk("todos/deleteByIdTodos", async (id: number, { dispatch }) => {
  try {
    await axios.delete(api + "/" + id);
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const addTodos = createAsyncThunk("todos/addTodos", async (todo: NewTodo, { dispatch }) => {
  try {
    const formData = new FormData();
    formData.append("name", todo.name);
    formData.append("description", todo.description);
    formData.append("userId", String(todo.userId));
    formData.append("priority", todo.priority);

    if (todo.dueDate) {
      formData.append("dueDate", todo.dueDate);
    }

    formData.append("images", todo.image);

    await axios.post(api, formData);
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const editTodos = createAsyncThunk("todos/editTodos", async (todo: Todo, { dispatch }) => {
  try {
    await axios.put(api + "/" + todo.id, todo);
    dispatch(getTodos())
  } catch (error) {
    console.error(error)
  }
});

export const toggleTodoStatus = createAsyncThunk("todos/toggleTodoStatus", async (id: number, { dispatch }) => {
  try {
    await axios.patch(api + "/" + id + "/status")
    dispatch(getTodos())
  } catch (error) {
    console.error(error)
  }
});
