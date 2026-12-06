import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useApiUsers } from "@/lib/apiUsers";
import type { ApiUser } from "@/lib/apiUsers";
import { Pencil, Trash2, MapPin, Phone, CalendarDays, Search } from "lucide-react";

const MockApiCrud = () => {
  const { dataList, getData, addData, deleteData, editData } = useApiUsers();

  const [editingUser, setEditingUser] = useState<ApiUser | null>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    city: "",
    phone: "",
    age: "",
  });

  useEffect(() => {
    getData();
  }, [getData]);

  const handleAdd = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const user = {
      name: formData.name,
      city: formData.city,
      phone: formData.phone,
      age: Number(formData.age),
    };

    await addData(user);

    setFormData({ name: "", city: "", phone: "", age: "" });
    setOpen(false);
  };

  const handleEdit = (user: ApiUser) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      city: user.city,
      phone: user.phone,
      age: String(user.age),
    });
    setOpen(true);
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingUser === null) return;

    const user = {
      name: formData.name,
      city: formData.city,
      phone: formData.phone,
      age: Number(formData.age),
    };

    await editData(editingUser.id, user);

    setEditingUser(null);
    setOpen(false);
  };

  const filteredUsers = dataList.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-10">
      <div className="rounded-3xl bg-gradient-to-r from-slate-950 to-blue-950 p-8 sm:p-12 text-white shadow-xl">
        <p className="text-sm tracking-widest text-blue-300">MANAGEMENT SYSTEM</p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-bold">Users Directory</h1>
        <p className="mt-3 text-sm text-slate-400">
          Manage your users and keep everything organized.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">All Users</h2>
          <p className="mt-1 text-sm text-slate-500">Manage your user information</p>
        </div>

        <div className="flex gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name..." className="w-full rounded-xl border bg-white py-3 pl-12 pr-4 text-sm outline-none focus:border-blue-500" />
          </div>

          <button
            onClick={() => {
              setEditingUser(null);
              setFormData({ name: "", city: "", phone: "", age: "" });
              setOpen(true);
            }}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Add User
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredUsers.map((user) => (
          <div key={user.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 className="font-bold text-slate-900">{user.name}</h3>
                <p className="mt-1 text-xs text-slate-400">ID: {user.id}</p>
              </div>
            </div>

            <div className="my-6 border-t border-slate-100" />

            <div className="space-y-4 text-sm text-slate-600">
              <p className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-500" />
                {user.city}
              </p>
              <p className="flex items-center gap-3">
                <Phone size={18} className="text-indigo-500" />
                {user.phone}
              </p>
              <p className="flex items-center gap-3">
                <CalendarDays size={18} className="text-amber-500" />
                {user.age} years old
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
              <button onClick={() => handleEdit(user)} className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-600 hover:text-white">
                <Pencil size={16} /> Edit
              </button>

              <button onClick={() => deleteData(user.id)} className="flex items-center justify-center gap-2 rounded-xl bg-red-50 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white">
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-5 text-2xl font-bold">
              {editingUser ? "Edit User" : "Add User"}
            </h2>

            <form onSubmit={editingUser ? handleUpdate : handleAdd} className="space-y-4">
              <input placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-lg border p-3 outline-none focus:border-blue-500" required />

              <input placeholder="City" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className="w-full rounded-lg border p-3 outline-none focus:border-blue-500" required />

              <input placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full rounded-lg border p-3 outline-none focus:border-blue-500" required />

              <input type="number" min="1" placeholder="Age" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} className="w-full rounded-lg border p-3 outline-none focus:border-blue-500" required />

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => { setOpen(false); setEditingUser(null); }} className="rounded-lg border px-5 py-2.5 hover:bg-slate-100">Cancel</button>

                <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700">
                  {editingUser ? "Save" : "Add User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockApiCrud