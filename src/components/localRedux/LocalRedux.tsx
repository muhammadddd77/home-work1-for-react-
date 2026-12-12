import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";
import { deleteTodo, editTodo, addTodo } from "./todoSlice";
import { useState } from "react";
import type { Todo } from "./types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function LocalRedux() {
  const data = useSelector((state: RootState) => state.todo.data);
  const dispatch = useDispatch<AppDispatch>();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  function handleDelete(id: number) {
    dispatch(deleteTodo(id));
  }

  function handleAdd() {
    dispatch(addTodo({ id: Date.now(), name, age: Number(age) }));
    setOpen(false);
    setName("");
    setAge("");
  }

  function handleEdit(todo: Todo) {
    setEditId(todo.id);
    setName(todo.name);
    setAge(String(todo.age));
    setOpen(true);
  }

  function handleUpdate() {
    if (editId === null) return;

    dispatch(editTodo({ id: editId, name, age: Number(age) }));

    setOpen(false);
    setEditId(null);
    setName("");
    setAge("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="text-xl text-gray-500">Back</Link>

        <div className="my-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Local Redux</h1>
          <Button onClick={() => { setEditId(null); setName(""); setAge(""); setOpen(true); }}>Add Todo</Button>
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
                <Button onClick={() => handleDelete(e.id)} variant="destructive">Delete</Button>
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

export default LocalRedux