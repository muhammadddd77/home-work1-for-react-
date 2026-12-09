import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";
import { getTodoById } from "./api/todosApi";

function TodoInfo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { todoInfo } = useSelector((state: RootState) => state.todos);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      dispatch(getTodoById(Number(id))).finally(() => setLoading(false));
    }
  }, [id, dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-2xl">
        <button onClick={() => navigate(-1)} className="mb-6 rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700">
          Back
        </button>

        {loading ? (
          <h2 className="text-center text-xl">Loading...</h2>
        ) : !todoInfo ? (
          <h2 className="text-center text-xl">Todo not found</h2>
        ) : (
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h1 className="mb-4 text-2xl font-bold">{todoInfo.name}</h1>

            {todoInfo.images?.map((image) => (
              <img key={image.id} src={image.url} alt={todoInfo.name} className="mb-4 h-64 w-full rounded-lg object-cover" />
            ))}

            <p className="mb-4 text-gray-600">{todoInfo.description}</p>
            <p className="mb-3 font-medium">Status: {todoInfo.isCompleted ? "Completed" : "Not completed"}</p>
            <p className="mb-3">Priority: {todoInfo.priority}</p>
            <p>Due Date: {todoInfo.dueDate || "No date"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoInfo
