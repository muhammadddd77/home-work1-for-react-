import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getData } from "../api/todo";
import type { Todo } from "../types/todo";
import TodoCard from "./TodoCard";

export default function PaginationTodos() {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data } = useQuery<Todo[]>({
    queryKey: ["todos", "page", page],
    queryFn: () => getData(page),
  });

  useEffect(() => {
    queryClient.prefetchQuery({
      queryKey: ["todos", "page", page + 1],
      queryFn: () => getData(page + 1),
    });
  }, [page, queryClient]);

  if (!data) return <p>Загрузка...</p>;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {data.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>Назад</button>
        <span>{page}</span>
        <button onClick={() => setPage(page + 1)} disabled={data.length < 9}>Вперёд</button>
      </div>
    </>
  )
}