import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { UsersResponse, UserInput } from "@/types/user";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://to-dos-api.softclub.tj/api/users",
  }),
  endpoints: (build) => ({
    getUsers: build.query<UsersResponse, void>({
      query: () => "",
    }),
    deleteUsers: build.mutation<null, number>({
      query: (id) => ({ url: `/${id}`, method: "DELETE" }),
    }),
    addUsers: build.mutation<void, UserInput>({
      query: (user) => ({ url: "", method: "POST", body: user }),
    }),
    updateUsers: build.mutation<void, {
      id: number;
      name: string;
      age: number;
      status: boolean;
      birthYear: number;
    }>({
      query: (user) => ({
        url: `/${user.id}`,
        method: "PUT",
        body: {
          name: user.name,
          age: user.age,
          status: user.status,
          birthYear: user.birthYear,
        },
      }),
    }),
  }),
});

export const { useGetUsersQuery, useDeleteUsersMutation, useAddUsersMutation, useUpdateUsersMutation } = usersApi