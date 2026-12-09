import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";
import type { Todo } from "../../../types/todo";
import { getTodos, getUsers } from "./api/todosApi";
import AddTodoDialog from "./components/AddTodoDialog";
import EditTodoDialog from "./components/EditTodoDialog";
import TodoCard from "./components/TodoCard";

function Todos() {
  const dispatch = useDispatch<AppDispatch>();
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

        {selectedTodo && <EditTodoDialog key={selectedTodo.id} todo={selectedTodo} open={true} closeDialog={() => setSelectedTodo(null)} />}

        {isLoading ? (
          <h2 className="text-center text-xl">Loading...</h2>
        ) : data.length === 0 ? (
          <h2 className="text-center text-xl">No todos yet</h2>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {data.map((todo) => (
              <TodoCard key={todo.id} todo={todo} openEditDialog={setSelectedTodo} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Todos
