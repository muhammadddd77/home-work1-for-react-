import type { Todo } from "@/types/todo";
import { useChangeTodoStatusMutation } from "@/api/todosApi";
import { Link } from "react-router-dom";

type Props = {
  todo: Todo;
  onDelete: (id: number) => void;
  onEdit: (todo: Todo) => void;
  isDeleting: boolean;
};

function TodoCard({ todo, onDelete, onEdit, isDeleting }: Props) {
  const [changeTodoStatus, { isLoading: isChanging }] = useChangeTodoStatusMutation();

  async function handleChangeStatus() {
    try {
      await changeTodoStatus(todo.id).unwrap();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-xl font-bold">{todo.name}</h2>

      <div className="mb-4 flex flex-wrap gap-2">
        {todo.images?.map((image) => (
          <img key={image.id} src={image.url} alt={todo.name} className="h-24 w-24 rounded-lg object-cover" />
        ))}
      </div>

      <p className="mb-3 text-gray-500">{todo.description}</p>
      <p className="text-sm text-gray-500">User: {todo.owner?.name}</p>
      <p className="text-sm text-gray-500">Priority: {todo.priority}</p>
      <p className="text-sm text-gray-500">Due date: {todo.dueDate ?? "No date"}</p>

      <span className={`mt-3 inline-block rounded-full px-3 py-1 text-sm ${todo.isCompleted ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
        {todo.isCompleted ? "Completed" : "Active"}
      </span>

      <div className="mt-4 flex flex-wrap gap-2">
        <button disabled={isDeleting} onClick={() => onDelete(todo.id)} className="rounded-lg bg-red-100 px-4 py-2 text-red-600 disabled:opacity-50">
          {isDeleting ? "Deleting..." : "Delete"}
        </button>

        <button onClick={() => onEdit(todo)} className="rounded-lg bg-blue-100 px-4 py-2 text-blue-600">
          Edit
        </button>

        <button disabled={isChanging} onClick={handleChangeStatus} className="rounded-lg bg-green-100 px-4 py-2 text-green-600 disabled:opacity-50">
          {isChanging ? "Loading..." : todo.isCompleted ? "Вернуть" : "Выполнено"}
        </button>

        <Link to={`/todo/${todo.id}`} className="rounded-lg bg-gray-100 px-4 py-2">
          Info
        </Link>
      </div>
    </div>
  );
}

export default TodoCard