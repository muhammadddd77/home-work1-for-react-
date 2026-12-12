import { useState } from "react";
import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { dataAtom } from "./atoms";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Todo } from "./types";

function LocalJotai() {
  const [data, setData] = useAtom(dataAtom);

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  function handleDelete(id: number) {
    setData(data.filter((e) => e.id !== id));
  }

  function handleAdd() {
    setData([...data, { id: Date.now(), name, age: Number(age) }]);
    setName("");
    setAge("");
    setOpen(false);
  }

  function handleEdit(todo: Todo) {
    setEditId(todo.id);
    setName(todo.name);
    setAge(String(todo.age));
    setOpen(true);
  }

  function handleUpdate() {
    setData(data.map((e) =>
      e.id === editId ? { ...e, name, age: Number(age) } : e
    ))

    setEditId(null);
    setName("");
    setAge("");
    setOpen(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="text-xl text-gray-500">Back</Link>

        <div className="my-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Local Jotai</h1>
          <Button onClick={() => { setEditId(null); setName(""); setAge(""); setOpen(true); }}>
            Add Todo
          </Button>
        </div>

        <div className="space-y-3">
          {data.map((e) => (
            <div key={e.id} className="flex items-center justify-between rounded-xl border bg-white p-5">
              <div>
                <h2 className="font-semibold">{e.name}</h2>
                <p className="text-gray-500">{e.age}</p>
              </div>

              <div className="flex gap-2">
                <Button onClick={() => handleEdit(e)}>Edit</Button>
                <Button variant="destructive" onClick={() => handleDelete(e.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editId !== null ? "Edit Todo" : "Add Todo"}</DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />

              <Button onClick={editId !== null ? handleUpdate : handleAdd} className="w-full">
                {editId !== null ? "Update" : "Add"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default LocalJotai