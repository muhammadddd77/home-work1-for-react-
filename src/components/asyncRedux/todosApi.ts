import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { TodoData } from "./types";

export const API = "https://to-dos-api.softclub.tj/api/todos";

export const getData = createAsyncThunk("asyncTodo/getData", async () => {
  try {
    const { data } = await axios.get(API);
    return data.data
  } catch (error) {
    console.error(error);
  }
});

export const deleteData = createAsyncThunk("asyncTodo/deleteData", async (id: number, { dispatch }) => {
  try {
    await axios.delete(API + "/" + id);
    dispatch(getData());
  } catch (error) {
    console.error(error);
  }
});

export const editData = createAsyncThunk("asyncTodo/editData", async ({ id, todo }: { id: number; todo: TodoData }, { dispatch }) => {
  try {
    await axios.put(API + "/" + id, todo);
    dispatch(getData());
  } catch (error) {
    console.error(error);
  }
});

export const addData = createAsyncThunk("asyncTodo/addData", async (formData: FormData, { dispatch }) => {
  try {
    await axios.post(API, formData);
    dispatch(getData());
  } catch (error) {
    console.error(error);
  }
});