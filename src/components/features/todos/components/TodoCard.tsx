import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../../../app/store";
import type { Todo } from "../../../../types/todo";
import { Button } from "@/components/ui/button";
import { deleteTodos, toggleTodoStatus } from "../api/todosApi";

interface TodoCardProps {
  todo: Todo;
  openEditDialog: (todo: Todo) => void;
}

function TodoCard({ todo, openEditDialog }: TodoCardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold">{todo.name}</h2>

      {todo.images?.map((image) => (
        <img key={image.id} src={image.url} alt={todo.name} className="mt-3 h-40 w-full rounded-lg object-cover" />
      ))}

      <p className="mt-2 text-gray-500">{todo.description}</p>
      <Button onClick={() => dispatch(toggleTodoStatus(todo.id))}>{todo.isCompleted ? "Completed" : "Not completed"}</Button>
      <p className="mt-3 text-sm">Priority: {todo.priority}</p>
      <p className="mt-1 text-sm">Due Date: {todo.dueDate || "No date"}</p>
      <p className="mt-1 text-sm">User: {todo.owner?.name || "No user"}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => openEditDialog(todo)}>Edit</Button>
        <Button onClick={() => dispatch(deleteTodos(todo.id))} variant="destructive">Delete</Button>
        <Button variant="secondary" onClick={() => navigate(`/todos/${todo.id}`)}>Info</Button>
      </div>
    </div>
  )
}

export default TodoCard
