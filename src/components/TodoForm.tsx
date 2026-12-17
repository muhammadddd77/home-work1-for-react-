import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUsers, postTodo, putTodo } from "../api/todo";
import type { Todo, User } from "../types/todo";

export default function TodoForm({ todo, onClose }: { todo?: Todo; onClose: () => void }) {
  const queryClient = useQueryClient();
  const { data: users } = useQuery<User[]>({ queryKey: ["users"], queryFn: getUsers });

  const mutation = useMutation({
    mutationFn: (form: FormData) =>
      todo ? putTodo(todo.id, { ...todo, ...Object.fromEntries(form) }) : postTodo(form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      onClose()
    },
  });

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <form action={(form) => mutation.mutate(form)} className="flex w-80 flex-col gap-3 rounded-2xl bg-white p-6">
        <input name="name" placeholder="Название" defaultValue={todo?.name} required />
        <input name="description" placeholder="Описание" defaultValue={todo?.description} required />
        {!todo && <input name="images" type="file" accept=".jpg,.jpeg,.png,.webp,.gif" required />}

        {users && (
          <select name="userId" defaultValue={todo?.owner?.id}>
            {users.map((user) => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        )}

        <button className="bg-black text-white">Сохранить</button>
        <button type="button" onClick={onClose}>Отмена</button>
      </form>
    </div>
  );
}