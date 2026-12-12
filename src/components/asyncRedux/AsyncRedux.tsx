import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../localRedux/store";
import { getData, deleteData, editData, addData } from "./todosApi";
import type { Todo } from "./types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function AsyncRedux() {
  const data = useSelector((state: RootState) => state.asyncTodo.data);
  const dispatch = useDispatch<AppDispatch>();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [userId, setUserId] = useState("");
  const [image, setImage] = useState<File | null>(null);

  function handleDelete(id: number) {
    dispatch(deleteData(id));
  }

  function handleEdit(todo: Todo) {
    setEditId(todo.id);
    setName(todo.name);
    setDescription(todo.description);
    setUserId(String(todo.userId));
    setOpen(true);
  }

  async function handleAdd() {
    if (!name.trim() || !description.trim() || !userId || !image) return;

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("userId", userId);
    formData.append("images", image);

    await dispatch(addData(formData));

    setName("");
    setDescription("");
    setUserId("");
    setImage(null);
    setOpen(false);
  }

  async function handleUpdate() {
    if (editId === null) return;

    await dispatch(editData({
      id: editId,
      todo: { name, description, userId: Number(userId),
      },
    }));

    setOpen(false);
    setEditId(null);
    setName("");
    setDescription("");
    setUserId("");
  }

  useEffect(() => {
    dispatch(getData());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="text-xl text-gray-500">
          Back
        </Link>

        <div className="my-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">
            Async Redux
          </h1>

          <Button onClick={() => {
            setEditId(null);
            setName("");
            setDescription("");
            setUserId("");
            setImage(null);
            setOpen(true);
          }}>
            Add Todo
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((e) => (
            <div key={e.id} className="rounded-xl border bg-white p-4">
              <div className="grid grid-cols-2 gap-2">
                {e.images?.map((img) => (
                  <img key={img.id} src={img.url} alt={e.name} className="aspect-square w-full rounded-lg object-cover" />
                ))}
              </div>

              <h2 className="mt-3 font-semibold">{e.name}</h2>
              <p className="mt-2 text-sm text-gray-500">{e.description}</p>

              <div className="mt-4 flex gap-2">
                <Button onClick={() => handleEdit(e)}>Edit</Button>
                <Button onClick={() => handleDelete(e.id)} variant="destructive">
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editId !== null ? "Edit Todo" : "Add Todo"}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />

              <Input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />

              <Input type="number" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />

              {editId === null && (
                <Input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
              )}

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

export default AsyncRedux