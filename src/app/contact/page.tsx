"use client";

import { useEffect, useState } from "react";
import { addData, deleteData, editData, getData, User } from "./api";

const Page = () => {
  const [data, setData] = useState<User[]>([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [status, setStatus] = useState(true);

  useEffect(() => {
    getData().then(setData);
  }, []);

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setName("");
    setAge("");
    setStatus(true);
  };

  const handleEdit = (user: User) => {
    setEditId(user.id);
    setName(user.name);
    setAge(String(user.age));
    setStatus(user.status);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = { name, age: Number(age), status };
    if (editId) {
      await editData(editId, user);
    } else {
      await addData(user);
    }
    setData(await getData());
    handleClose();
  };

  const handleDelete = async (id: number) => {
    await deleteData(id);
    setData(await getData());
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Users</h1>
        <button onClick={() => setOpen(true)} className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
          Add User
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((e) => (
          <div key={e.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <p className="text-sm text-gray-400">ID: {e.id}</p>
            <h2 className="mb-2 text-xl font-bold">{e.name}</h2>
            <p className="text-gray-500">Age: {e.age}</p>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-sm ${e.status ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
              {e.status ? "Active" : "Inactive"}
            </span>
            <p className="mt-4 text-xs text-gray-500">Created: {new Date(e.createdAt).toLocaleString()}</p>
            <div className="mt-5 flex gap-2">
              <button onClick={() => handleEdit(e)} className="flex-1 cursor-pointer rounded-lg bg-yellow-100 py-2 text-yellow-800 hover:bg-yellow-200">
                Edit
              </button>
              <button onClick={() => handleDelete(e.id)} className="flex-1 cursor-pointer rounded-lg bg-red-100 py-2 text-red-600 hover:bg-red-200">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleSave} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold">{editId ? "Edit User" : "Add User"}</h2>
            <input required autoFocus minLength={2} maxLength={50} placeholder="Name" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-gray-300 p-3" />
            <input required type="number" min="1" max="120" placeholder="Age" aria-label="Age" value={age} onChange={(e) => setAge(e.target.value)} className="w-full rounded-lg border border-gray-300 p-3" />
            <select aria-label="Status" value={String(status)} onChange={(e) => setStatus(e.target.value === "true")} className="w-full rounded-lg border border-gray-300 p-3">
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
            <button className="w-full cursor-pointer rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700">Save</button>
            <button type="button" onClick={handleClose} className="w-full cursor-pointer rounded-lg bg-gray-200 p-3 hover:bg-gray-300">
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Page;
