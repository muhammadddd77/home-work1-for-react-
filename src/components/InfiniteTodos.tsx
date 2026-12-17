import { useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getData } from "../api/todo";
import type { Todo } from "../types/todo";
import TodoCard from "./TodoCard";

export default function InfiniteTodos() {
  const ref = useRef<HTMLDivElement>(null);

  const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
  queryKey: ["todos", "infinite"],
  queryFn: ({ pageParam }) => getData(pageParam),
  initialPageParam: 1,
  getNextPageParam: (todos, pages) => (todos.length === 9 ? pages.length + 1 : undefined),
})

  useEffect(() => {
    const observer = new IntersectionObserver(([item]) => {
      if (item.isIntersecting && hasNextPage) fetchNextPage();
    });

    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [data, hasNextPage, fetchNextPage]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {data?.pages.flat().map((todo: Todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>
      <div ref={ref} className="h-10" />
    </>
  );
}