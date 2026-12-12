import { useEffect, useState } from "react";
import type { User } from "./types/user";
import { useUserStore } from "./stores/zustand/userStore";
import { useAtomValue, useSetAtom } from "jotai";
import { usersAtom, getUsersAtom, addUserAtom, editUserAtom, deleteUserAtom,} from "./stores/jotai/userAtoms";
import { useAppDispatch, useAppSelector } from "./stores/redux/hooks";
import { getUsers as getReduxUsers, addUser as addReduxUser, editUser as editReduxUser, deleteUser as deleteReduxUser,} from "./stores/redux/userSlice";
import UserFormDialog from "./components/users/UserFormDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function App() {
  const zustandUsers = useUserStore((state) => state.users);
  const zustandGetUsers = useUserStore((state) => state.getUsers);
  const zustandAddUser = useUserStore((state) => state.addUser);
  const zustandEditUser = useUserStore((state) => state.editUser);
  const zustandDeleteUser = useUserStore((state) => state.deleteUser);

  const jotaiUsers = useAtomValue(usersAtom);
  const getJotaiUsers = useSetAtom(getUsersAtom);
  const addJotaiUser = useSetAtom(addUserAtom);
  const editJotaiUser = useSetAtom(editUserAtom);
  const deleteJotaiUser = useSetAtom(deleteUserAtom);

  const dispatch = useAppDispatch();
  const reduxUsers = useAppSelector((state) => state.users.users);

  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    zustandGetUsers();
    getJotaiUsers();
    dispatch(getReduxUsers());
  }, [zustandGetUsers, getJotaiUsers, dispatch]);

const handleAdd = (user: User) => {
  zustandAddUser(user);
  addJotaiUser(user);
  dispatch(addReduxUser(user));
};

  const handleEdit = (user: User) => {
    const id = user.id;
    zustandEditUser(id, user);
    editJotaiUser({ id, user });
    dispatch(editReduxUser({ id, user }));
  };

  const handleDelete = (id: number) => {
    zustandDeleteUser(id)
    deleteJotaiUser(id)
    dispatch(deleteReduxUser(id));
  };

  const handleSave = (user: User) => {
    if (selectedUser) {
      handleEdit(user)
    } else {
      handleAdd(user)
    }
    setSelectedUser(null)
  }

  const openAdd = () => {
    setSelectedUser(null);
    setOpen(true);
  }

  const openEdit = (user: User) => {
    setSelectedUser(user);
    setOpen(true);
  };

  const filteredUsers = zustandUsers.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Local CRUD</h1>
          <Button onClick={openAdd}>+ Add User</Button>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-gray-500">Zustand</p>
            <h2 className="text-2xl font-bold">{zustandUsers.length}</h2>
          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-gray-500">Jotai</p>
            <h2 className="text-2xl font-bold">{jotaiUsers.length}</h2>
          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-gray-500">Redux</p>
            <h2 className="text-2xl font-bold">{reduxUsers.length}</h2>
          </div>
        </div>

        <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="mb-5 bg-white"/>

        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
              <div>
                <h3 className="font-semibold">
                  {user.name} {user.surname}
                </h3>
                <p className="text-sm text-gray-500">
                  {user.city} · {user.age} · {user.job}
                </p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => openEdit(user)}>
                  Edit
                </Button>
                <Button variant="destructive" onClick={() => handleDelete(user.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

    
      {open && (<UserFormDialog open={open} onOpenChange={setOpen} onSubmit={handleSave} initialData={selectedUser} />)}
    </div>
  );
}

export default App