import { useState, type FormEvent } from "react";
import { useGetUsersQuery, useDeleteUsersMutation, useAddUsersMutation, useUpdateUsersMutation } from "@/api/usersApi";
import type { User } from "@/types/user";

function Home() {
  const { data, isLoading, isError, refetch } = useGetUsersQuery()
  const [deleteUser] = useDeleteUsersMutation()
  const [addUser] = useAddUsersMutation()
  const [updateUser] = useUpdateUsersMutation()

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [status, setStatus] = useState(true);

  const handleEdit = (user: User) => {
    setEditId(user.id);
    setName(user.name);
    setAge(String(user.age));
    setBirthYear(String(user.birthYear ?? ""));
    setStatus(user.status);
    setOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (editId !== null) {
      await updateUser({ id: editId, name, age: Number(age), status, birthYear: Number(birthYear) }).unwrap();
    } else {
      await addUser({ name, age: Number(age), status, birthYear: Number(birthYear) }).unwrap();
    }

    setName("");
    setAge("");
    setBirthYear("");
    setStatus(true);
    setEditId(null);
    setOpen(false);
    refetch();
  }

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>Error loading users</h1>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Users</h1>
          <button onClick={() => { setEditId(null); setName(""); setAge(""); setBirthYear(""); setStatus(true); setOpen(true); }} className="rounded-lg bg-blue-600 px-5 py-2 text-white">Add User</button>
        </div>

        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6">
              <h2 className="text-xl font-bold">{editId !== null ? "Edit User" : "Add User"}</h2>
              <input required className="w-full rounded-lg border p-3" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
              <input required type="number" min="1" className="w-full rounded-lg border p-3" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
              <select className="w-full rounded-lg border p-3" value={String(status)} onChange={(e) => setStatus(e.target.value === "true")}>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
              <input required type="number" min="1900" max="2026" className="w-full rounded-lg border p-3" placeholder="Birth Year" value={birthYear} onChange={(e) => setBirthYear(e.target.value)} />
              <button className="w-full rounded-lg bg-blue-600 p-3 text-white">{editId !== null ? "Save" : "Add User"}</button>
              <button type="button" onClick={() => { setOpen(false); setEditId(null); setName(""); setAge(""); setBirthYear(""); setStatus(true); }} className="w-full rounded-lg bg-gray-200 p-3">Cancel</button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data?.data?.map((e) => (
            <div key={e.id} className="rounded-xl border bg-white p-5 shadow-sm">
              <h2 className="mb-3 text-xl font-bold">{e.name}</h2>
              <p className="text-gray-500">Age: {e.age}</p>
              <p className="text-gray-500">Birth Year: {e.birthYear ?? "—"}</p>
              <span className={`mt-3 inline-block rounded-full px-3 py-1 text-sm ${e.status ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{e.status ? "Active" : "Inactive"}</span>
              <p className="mt-4 text-xs text-gray-400">{e.createdAt ? new Date(e.createdAt).toLocaleString() : "—"}</p>
              <div className="mt-5 flex gap-2">
                <button onClick={() => handleEdit(e)} className="flex-1 rounded-lg bg-yellow-100 py-2 text-yellow-700">Edit</button>
                <button onClick={async () => { await deleteUser(e.id).unwrap(); refetch(); }} className="flex-1 rounded-lg bg-red-100 py-2 text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home