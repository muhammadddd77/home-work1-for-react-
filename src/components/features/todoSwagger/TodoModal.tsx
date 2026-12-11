import { useState } from "react";
import type { FormEvent } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";
import type { Todo, User } from "./todosAtom";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  users: User[];
  todo: Todo | null;
  onSubmit: (name: string, description: string, image: File | null, userId: number) => void;
};

function TodoModal({ open, onOpenChange, users, todo, onSubmit }: Props) {
  const [name, setName] = useState(todo?.name || "");
  const [description, setDescription] = useState(todo?.description || "");
  const [image, setImage] = useState<File | null>(null);
  const [userId, setUserId] = useState(todo ? String(todo.userId) : "");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!userId) return;
    if (!todo && !image) return;

    onSubmit(name, description, image, Number(userId));
  }

  function handleClose() {
    setName("");
    setDescription("");
    setImage(null);
    setUserId("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={(value) => {
      if (!value) handleClose();
      else onOpenChange(true);
    }}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{todo ? "Edit Todo" : "Add Todo"}</DialogTitle>
          <DialogDescription>Enter your todo information.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Todo name" maxLength={100} required />

          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Todo description" maxLength={1000} required />

          <Select value={userId} onValueChange={setUserId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose user" />
            </SelectTrigger>

            <SelectContent>
              {users.map((user) => (
                <SelectItem key={user.id} value={String(user.id)}>
                  {user.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {!todo && (
            <Input type="file" accept=".jpg,.jpeg,.png,.webp,.gif" required onChange={(e) => {
                const file = e.target.files?.[0] || null;

                if (file && file.size > 5 * 1024 * 1024) {
                  alert("Image must be smaller than 5 MB");
                  e.target.value = "";
                  setImage(null);
                  return;
                }

                setImage(file);
              }}
            />
          )}

          {image && <p className="text-sm text-gray-500">{image.name}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>

            <Button type="submit">
              {todo ? "Update" : "Add"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default TodoModal