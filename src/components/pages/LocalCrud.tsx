import { useState } from "react";
import type { FormEvent } from "react";
import { useLocalUsers } from "@/lib/user";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";

const LocalCrud = () => {
  const { users, addUser, deleteUser, editUser } = useLocalUsers();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const handleAdd = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setAge("");
    setOpen(true);
  };

  const handleEdit = (user: (typeof users)[number]) => {
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
    setAge(String(user.age));
    setOpen(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const user = { id: editId ?? Date.now(), name, email, age: Number(age) };

    if (editId !== null) editUser(editId, user);
    else addUser(user);

    setName("");
    setEmail("");
    setAge("");
    setEditId(null);
    setOpen(false);
  };

  return (
    <div className="space-y-7 pb-10">
      <div className="flex items-center justify-between rounded-3xl bg-gradient-to-r from-slate-950 to-blue-950 p-8 text-white shadow-xl sm:p-10">
        <div>
          <p className="text-sm tracking-widest text-blue-300">LOCAL MANAGEMENT</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Local CRUD</h1>
        </div>
        <Button onClick={handleAdd} className="bg-blue-600 px-5 py-6 hover:bg-blue-500">
          Add User
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-2xl p-6 shadow-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {editId !== null ? "Edit User" : "Add New User"}
            </DialogTitle>
            <DialogDescription>Enter user information below.</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label>Age</Label>
              <Input type="number" min="1" placeholder="Enter age" value={age} onChange={(e) => setAge(e.target.value)} required />
            </div>

            <DialogFooter>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                {editId !== null ? "Save Changes" : "Add User"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b px-6 py-5">
          <h2 className="text-xl font-bold text-slate-900">Users List</h2>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Age</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className="hover:bg-blue-50/40">
                  <TableCell className="text-slate-400">{user.id}</TableCell>
                  <TableCell className="font-semibold">{user.name}</TableCell>
                  <TableCell className="text-slate-500">{user.email}</TableCell>
                  <TableCell>
                    <span className="rounded-lg bg-blue-50 px-3 py-1 text-sm text-blue-600">
                      {user.age}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<Button variant="ghost" size="icon"><MoreHorizontal /></Button>} />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(user)}>Edit</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onClick={() => deleteUser(user.id)}>
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default LocalCrud