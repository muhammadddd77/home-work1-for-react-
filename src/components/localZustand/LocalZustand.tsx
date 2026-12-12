import { useState } from "react";
import { Link } from "react-router-dom";
import { useLocalZustand } from "./store";

function LocalZustand() {
  const data = useLocalZustand((state) => state.data);
  const deleteTodo = useLocalZustand((state) => state.deleteTodo);
  const addTodo = useLocalZustand((state) => state.addTodo);
  const editTodo = useLocalZustand((state) => state.editTodo);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  function handleDelete(id: number) {
    deleteTodo(id)
  }

  function handleEdit(id: number, name: string, age: number) {
    setEditId(id)
    setName(name)
    setAge(String(age))
    setOpen(true)
  }

  function handleSave() {

    if (editId !== null) {
      editTodo(editId, name, Number(age));
    } else {
      addTodo(name, Number(age));
    }

    setName("")
    setAge("")
    setEditId(null)
    setOpen(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="rounded-xl bg-cyan-900 text-xl text-gray-500">
          Back
        </Link>

        <div className="my-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Local Zustand</h1>

          <button
            type="button"
            onClick={() => {
              setEditId(null)
              setName("")
              setAge("")
              setOpen(true)
            }} className="rounded-lg bg-blue-600 px-4 py-2 text-white">
            Add Todo
          </button>
        </div>

        <div className="space-y-3">
          {data.map((e) => 
            <div key={e.id} className="flex items-center justify-between rounded-xl border bg-white p-5">
              <div>
                <h2 className="font-semibold">{e.name}</h2>
                <p className="text-gray-500">{e.age}</p>
              </div>

              <div className="flex gap-2">
                <button onClick={() => handleEdit(e.id, e.name, e.age)} className="rounded-lg bg-blue-500 px-3 py-2 text-white">
                  Edit
                </button>

                <button onClick={() => handleDelete(e.id)} className="rounded-lg bg-red-500 px-3 py-2 text-white">
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>

        {open && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-5">
            <div className="w-full max-w-md rounded-xl bg-white p-6">
              <h2 className="mb-5 text-xl font-bold">
                {editId !== null ? "Edit Todo" : "Add Todo"}
              </h2>

              <div className="space-y-4">
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border p-3 outline-none" />

                <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} className="w-full rounded-lg border p-3 outline-none" />

                <div className="flex justify-end gap-3">
                  <button onClick={() => setOpen(false)} className="rounded-lg border px-4 py-2">
                    Cancel
                  </button>

                  <button type="button" onClick={handleSave} className="rounded-lg bg-blue-600 px-4 py-2 text-white">
                    {editId !== null ? "Update" : "Add"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LocalZustand