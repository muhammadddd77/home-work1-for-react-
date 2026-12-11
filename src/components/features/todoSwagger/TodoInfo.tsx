import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import type { Todo } from "./todosAtom";

const api = "https://to-dos-api.softclub.tj/api/todos";

function TodoInfo() {
  const { id } = useParams();

  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(true);

  async function getTodo() {
    try {
      const { data } = await axios.get(api + "/" + id);
      setTodo(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTodo();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  if (!todo) {
    return <p className="text-center mt-20">Todo not found</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-5">
      <Link to="/todos" className="text-blue-600 hover:underline">
        ← Back to Todos
      </Link>

      <div className="border rounded-xl p-6 mt-5 shadow-sm">
        <h1 className="text-3xl font-bold">{todo.name}</h1>

        <p className="text-gray-500 mt-4">{todo.description}</p>

        <p className="mt-4 text-sm text-gray-500">Todo ID: {todo.id}</p>

        {todo.images?.map((image) => (
          <img key={image.id} src={image.url} alt={todo.name} className="w-full rounded-lg mt-5" />
        ))}
      </div>
    </div>
  );
}

export default TodoInfo;