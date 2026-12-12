import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAtom } from "jotai";
import { Button } from "@/components/ui/button";
import UserBoard from "./components/UserBoard";
import AddUserDialog from "./components/addUserDialog";
import { addUser, editUser, deleteUser } from "./redux/userSlice";
import type { RootState, AppDispatch } from "./redux/store";
import { useUserStore } from "./zustand/userStore";
import { usersAtom } from "./jotai/userAtoms"
import type { User, UserForm } from "./types/user"

function App() {
  const [open, setOpen] = useState(false);

  const reduxData = useSelector((state: RootState) => state.users.data)

  const dispatch = useDispatch<AppDispatch>()

  const zustandAdd = useUserStore((state) => state.addUser);
  const zustandEdit = useUserStore((state) => state.editUser);
  const zustandDelete = useUserStore((state) => state.deleteUser);

  const [, setJotaiData] = useAtom(usersAtom);

  function handleAdd(user: UserForm) {
    const newUser: User = {
      id: Date.now(),
      ...user,
    };

    dispatch(addUser(newUser));
    zustandAdd(newUser);
    setJotaiData((state) => [...state, newUser])

    setOpen(false)
  }

  function handleEdit(id: number, user: UserForm) {
    dispatch(editUser({ id, user }));
    zustandEdit(id, user);

    setJotaiData((state) =>
      state.map((e) => (e.id === id ? { ...e, ...user } : e))
    );
  }

  function handleDelete(id: number) {
    dispatch(deleteUser(id));
    zustandDelete(id);

    setJotaiData((state) =>
      state.filter((e) => e.id !== id)
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-3xl font-bold">
        State Management CRUD
      </h1>

      <Button className="mb-6 w-full" onClick={() => setOpen(true)}>
        Add User
      </Button>

      <AddUserDialog open={open} onOpenChange={setOpen} onAdd={handleAdd}/>

      <UserBoard title="Redux + Zustand + Jotai" data={reduxData} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  );
}

export default App