import { Suspense, useState } from "react";
import { useAtom } from "jotai";
import { Link } from "react-router-dom";
import { getDataAtom, getUsersAtom, deleteDataAtom, addDataAtom, editDataAtom } from "./todosAtom";
import type { Todo } from "./todosAtom";
import TodoModal from "./TodoModal";

function Todos() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <TodoList />
    </Suspense>
  );
}

function TodoList() {
  const [data, refreshData] = useAtom(getDataAtom);
  const [usersData] = useAtom(getUsersAtom);
  const [, deleteData] = useAtom(deleteDataAtom);
  const [, addData] = useAtom(addDataAtom);
  const [, editData] = useAtom(editDataAtom);

  const [open, setOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  const users = usersData?.data || [];

  async function handleSave(name: string, description: string, image: File | null, userId: number) {
    try {
      if (selectedTodo) {
        await editData(selectedTodo.id, name, description, userId, selectedTodo.priority || "medium", selectedTodo.dueDate || null);
      } else {
        if (!image) return;
        await addData(name, description, image, userId);
      }

      await refreshData();
      setOpen(false);
      setSelectedTodo(null);
    } catch (error) {
      console.log(error);
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteData(id);
      await refreshData();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 p-5">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Todo List</h1>

        <button onClick={() => { setSelectedTodo(null); setOpen(true); }} className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700">
          + Add Todo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data?.data?.map((todo: Todo) => (
          <div key={todo.id} className="border rounded-xl p-5 shadow-sm hover:shadow-lg transition">
            <h2 className="text-xl font-bold">{todo.name}</h2>

            {todo.images?.map((image) => (<img key={image.id} src={image.url} alt={todo.name} className="w-full h-48 object-cover rounded-lg mb-4" />))}

            <p className="text-gray-500 mt-2">{todo.description}</p>

            <div className="flex gap-2 mt-4">
              <button onClick={() => { setSelectedTodo(todo); setOpen(true); }} className="bg-yellow-500 text-white px-4 py-2 rounded-lg">
                Edit
              </button>

              <button onClick={() => handleDelete(todo.id)} className="bg-red-500 text-white px-4 py-2 rounded-lg">
                Delete
              </button>
            </div>

            <Link to={`/todos/${todo.id}`} className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5">
              View Details
            </Link>
          </div>
        ))}
      </div>

      <TodoModal key={selectedTodo ? selectedTodo.id : "new"} open={open} onOpenChange={setOpen} users={users} todo={selectedTodo} onSubmit={handleSave} />
    </div>
  );
}

export default Todos;