import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Todo, TodosResponse, TodoStatsResponse } from "@/types/todo";

export const todosApi = createApi({
  reducerPath: "todosApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://to-dos-api.softclub.tj/api/todos",
  }),
  tagTypes: ["Todos"],
  keepUnusedDataFor: 5,
  endpoints: (build) => ({
    getTodos: build.query<TodosResponse, { page: number; pageSize: number }>({
      query: ({ page, pageSize }) => ({
        url: "",
        params: {
          page,
          pageSize,
        },
      }),
      providesTags: ["Todos"],
    }),

    deleteTodos: build.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),

    addTodos: build.mutation<Todo, FormData>({
      query: (body) => ({
        url: "",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Todos"],
    }),

    editTodos: build.mutation<
      Todo,
      {
        id: number;
        name: string;
        description: string;
        userId: number;
        priority: "low" | "medium" | "high";
        dueDate?: string;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Todos"],
    }),

    changeTodoStatus: build.mutation<Todo, number>({
      query: (id) => ({
        url: `/${id}/status`,
        method: "PATCH",
      }),
      invalidatesTags: ["Todos"],
    }),

    getTodoById: build.query<Todo, number>({
      query: (id) => `/${id}`,
      providesTags: ["Todos"],
    }),

    getTodoStats: build.query<TodoStatsResponse, number | void>({
      query: (userId) => ({
        url: "/stats",
        params: userId !== undefined ? { userId } : undefined,
      }),
      providesTags: ["Todos"],
    }),

    addTodoImages: build.mutation< Todo, { id: number; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/${id}/images`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Todos"],
    }),

    deleteTodoImage: build.mutation<void, number>({
      query: (imageId) => ({
        url: `/images/${imageId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),
  }),
});

export const { useGetTodosQuery, useDeleteTodosMutation, useAddTodosMutation, useEditTodosMutation, useChangeTodoStatusMutation, useGetTodoByIdQuery, useGetTodoStatsQuery, useAddTodoImagesMutation, useDeleteTodoImageMutation, } = todosApi;