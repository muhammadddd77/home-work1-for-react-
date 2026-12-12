import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle,} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { UserForm } from "../types/user";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (user: UserForm) => void;
};

function AddUserDialog({ open, onOpenChange, onAdd }: Props) {
  const { register, handleSubmit, reset } = useForm<UserForm>();

  function submit(data: UserForm) {
    onAdd(data);
    reset();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(submit)} className="space-y-3">
          <Input placeholder="Name" {...register("name")} />
          <Input placeholder="Surname" {...register("surname")} />
          <Input placeholder="Address" {...register("address")} />
          <Input placeholder="City" {...register("city")} />

          <Input type="number" placeholder="Age" {...register("age", { valueAsNumber: true })} />
          <Input placeholder="Language" {...register("lang")} />
          <Input placeholder="Job" {...register("job")} />
          <Input placeholder="Gender" {...register("gender")} />

          <Button type="submit" className="w-full">
            Add User
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddUserDialog;