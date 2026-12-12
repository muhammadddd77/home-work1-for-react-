import { useState } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle,} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { User, UserForm } from "../types/user";

type Props = {
  title: string;
  data: User[];
  onEdit: (id: number, user: UserForm) => void;
  onDelete: (id: number) => void;
};

function UserBoard({ title, data, onEdit, onDelete }: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Gender");
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const { register, handleSubmit, reset } = useForm<UserForm>();

  function handleEditClick(user: User) {
    setSelectedUser(user);

    reset({
      name: user.name,
      surname: user.surname,
      address: user.address,
      city: user.city,
      age: user.age,
      lang: user.lang,
      job: user.job,
      gender: user.gender,
    });

    setOpen(true);
  }

  function handleUpdate(user: UserForm) {
    if (selectedUser) {
      onEdit(selectedUser.id, user);
    }

    setOpen(false);
  }

  const filteredData = data.filter((e) => {
    const text = `${e.name} ${e.surname} ${e.city}`.toLowerCase();

    const searchMatch = text.includes(search.toLowerCase());
    const genderMatch = filter === "All Gender" || e.gender === filter;

    return searchMatch && genderMatch;
  });

  return (
    <div className="rounded-xl border bg-white p-5">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>

      <div className="space-y-3">
        <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />

        <select className="h-10 w-full rounded-md border px-3" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <div className="mt-5 space-y-4">
        {filteredData.map((e) => (
          <div key={e.id} className="rounded-xl border p-4">
            <h3 className="text-lg font-bold">
              {e.name} {e.surname}
            </h3>

            <p className="text-gray-500">ID: {e.id}</p>
            <p>{e.address}</p>
            <p>{e.city}</p>
            <p>Age: {e.age}</p>
            <p>{e.lang}</p>
            <p>{e.job}</p>
            <p>{e.gender}</p>

            <div className="mt-3 flex gap-2">
              <Button variant="outline" onClick={() => handleEditClick(e)}>
                Edit
              </Button>

              <Button variant="destructive" onClick={() => onDelete(e.id)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(handleUpdate)} className="space-y-3">
            <Input placeholder="Name" {...register("name")} />
            <Input placeholder="Surname" {...register("surname")} />
            <Input placeholder="Address" {...register("address")} />
            <Input placeholder="City" {...register("city")} />

            <Input
              type="number"
              placeholder="Age"
              {...register("age", { valueAsNumber: true })}
            />

            <Input placeholder="Language" {...register("lang")} />
            <Input placeholder="Job" {...register("job")} />
            <Input placeholder="Gender" {...register("gender")} />

            <Button type="submit" className="w-full">
              Save Changes
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default UserBoard