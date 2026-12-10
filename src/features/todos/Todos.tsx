import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState, AppDispatch } from "../../app/store";
import type { Todo } from "../../types/todo";
import { Button } from "@/components/ui/button";
import { getTodos, getUsers, deleteTodos, toggleTodoStatus } from "./todosApi";
import { AddTodoDialog, EditTodoDialog } from "./TodoDialogs";

function Todos() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data, isLoading, users } = useSelector((state: RootState) => state.todos);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  useEffect(() => {
    dispatch(getTodos())
    dispatch(getUsers())
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-3xl font-bold">Todos</h1>
        <AddTodoDialog users={users} />
        {selectedTodo && <EditTodoDialog key={selectedTodo.id} todo={selectedTodo} closeDialog={() => setSelectedTodo(null)} />}

        {isLoading ? (
          <h2 className="text-center text-xl">Loading...</h2>
        ) : data.length === 0 ? (
          <h2 className="text-center text-xl">No todos yet</h2>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {data.map((todo) => (
              <div key={todo.id} className="rounded-xl border bg-white p-5 shadow-sm">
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
                  <Button variant="outline" onClick={() => setSelectedTodo(todo)}>Edit</Button>
                  <Button onClick={() => dispatch(deleteTodos(todo.id))} variant="destructive">Delete</Button>
                  <Button variant="secondary" onClick={() => navigate(`/todos/${todo.id}`)}>Info</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Todos
