import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../app/store";
import type { Todo } from "../../types/todo";
import type { User } from "../../types/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { addTodos, editTodos } from "./todosApi";

interface AddTodoDialogProps {
  users: User[];
}

export function AddTodoDialog({ users }: AddTodoDialogProps) {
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

  function addTodo() {
    if (image && selectedUserId) {
      dispatch(addTodos({ name, description, image, userId: Number(selectedUserId), priority, dueDate }));
      setOpen(false);
      clearForm();
    }
  }

  return (
    <>
      <Button onClick={() => { clearForm(); setOpen(true); }} className="mb-5">Add Todo</Button>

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

interface EditTodoDialogProps {
  todo: Todo;
  closeDialog: () => void;
}

export function EditTodoDialog({ todo, closeDialog }: EditTodoDialogProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [name, setName] = useState(todo.name);
  const [description, setDescription] = useState(todo.description);
  const [priority, setPriority] = useState(todo.priority);
  const [dueDate, setDueDate] = useState(todo.dueDate || "");

  function editTodo() {
    dispatch(editTodos({ ...todo, name, description, priority, dueDate: dueDate || null }));
    closeDialog();
  }

  return (
    <Dialog open={true} onOpenChange={(open) => { if (!open) closeDialog(); }}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <select value={priority} onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")} className="w-full rounded-md border p-2">
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={closeDialog}>Cancel</Button>
          <Button onClick={editTodo}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
