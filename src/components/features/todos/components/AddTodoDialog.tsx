import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../app/store";
import type { User } from "../../../../types/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { addTodos } from "../api/todosApi";

interface AddTodoDialogProps {
  users: User[];
}

function AddTodoDialog({ users }: AddTodoDialogProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [dueDate, setDueDate] = useState("");

  function clearForm() {
    setName("");
    setDescription("");
    setImage(null);
    setPreview("");
    setSelectedUserId("");
    setPriority("medium");
    setDueDate("");
  }

  function openDialog() {
    clearForm();
    setOpen(true);
  }

  function addTodo() {
    if (image && selectedUserId) {
      dispatch(addTodos({ name, description, image, userId: Number(selectedUserId), priority, dueDate }));
      setOpen(false);
      clearForm();
    }
  }

  return (
    <>
      <Button onClick={openDialog} className="mb-5">Add Todo</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add Todo</DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />

            <select value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} className="w-full rounded-md border p-2">
              <option value="">Select User</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>

            <select value={priority} onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")} className="w-full rounded-md border p-2">
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>

            <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

            <Input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => { const file = e.target.files?.[0]; if (file) { setImage(file); setPreview(URL.createObjectURL(file)); } }} />
            {preview && <img src={preview} alt="Preview" className="h-32 w-full rounded-lg object-cover" />}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button disabled={!name.trim() || !description.trim() || !image || !selectedUserId} onClick={addTodo}>Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default AddTodoDialog