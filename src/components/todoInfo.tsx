import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "./ui/button";
import { api, img_url } from "./A";

type Todo = {
  id: number;
  name: string;
  description: string;
  images?: {
    imageName: string;
  }[];
};

export default function TodoInfo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [todo, setTodo] = useState<Todo | null>(null);

  async function getTodo() {
    try {
      const { data } = await axios.get(`${api}/${id}`);
      setTodo(data.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTodo();
  }, [id]);

  return (
    <div className="p-5">
      <Button onClick={() => navigate(-1)}>Back</Button>

      {todo && (
        <div className="mt-4 rounded-lg border p-4">
          <h1 className="text-xl font-bold">Todo Info: {id}</h1>

          {todo.images?.[0]?.imageName && (
            <img
              src={img_url + todo.images[0].imageName}
              alt={todo.name}
              width="200"
            />
          )}

          <h1>{todo.name}</h1>
          <p>{todo.description}</p>
        </div>
      )}
    </div>
  );
}