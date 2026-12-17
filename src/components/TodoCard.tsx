import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodo } from "../api/todo";
import type { Todo } from "../types/todo";
import TodoForm from "./TodoForm";

export default function TodoCard({ todo }: { todo: Todo }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md">
      <img src={todo.images[0]?.url} alt={todo.name} className="h-44 w-full object-cover" />

      <div className="p-4">
        <h2 className="text-lg font-bold">{todo.name}</h2>
        <p className="mb-3 text-sm text-zinc-500">{todo.description}</p>

        <div className="flex gap-2">
          <button onClick={() => setOpen(true)}>Изменить</button>
          <button onClick={() => mutation.mutate(todo.id)} className="text-red-600">Удалить</button>
        </div>
      </div>

      {open && <TodoForm todo={todo} onClose={() => setOpen(false)} />}
    </div>
  );
}