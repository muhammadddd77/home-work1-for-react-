import { useForm } from "react-hook-form";
import type { User } from "../../types/user";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (user: User) => void;
  initialData: User | null;
}

function generateId() {
  return Date.now();
}

function UserFormDialog({ open, onOpenChange, onSubmit, initialData }: Props) {
  let values: User;

  if (initialData !== null) {
    values = initialData;
  } else {
    values = {
      id: 0,
      name: "",
      surname: "",
      address: "",
      city: "",
      age: 0,
      lang: "",
      job: "",
      gender: "",
    };
  }

  const { register, handleSubmit } = useForm<User>({
    defaultValues: values,
  });

const submitForm = (data: User) => {
  if (initialData !== null) {
    data.id = initialData.id;
  } else {
    data.id = generateId();
  }

  onSubmit(data);
  onOpenChange(false);
};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit User" : "Add User"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(submitForm)} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="Name" {...register("name", { required: true })} />
            <Input placeholder="Surname" {...register("surname", { required: true })} />
            <Input placeholder="Address" {...register("address", { required: true })} />
            <Input placeholder="City" {...register("city", { required: true })} />
            <Input type="number" placeholder="Age" {...register("age", { valueAsNumber: true })} />
            <Input placeholder="Language" {...register("lang")} />
            <Input placeholder="Job" {...register("job")} />
            <Input placeholder="Gender" {...register("gender")} />
          </div>

          <Button type="submit" className="w-full">Save</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default UserFormDialog;