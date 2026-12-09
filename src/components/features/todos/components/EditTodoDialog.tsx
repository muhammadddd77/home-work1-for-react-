import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../app/store";
import type { Todo } from "../../../../types/todo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { editTodos } from "../api/todosApi";

interface EditTodoDialogProps {
  todo: Todo;
  open: boolean;
  closeDialog: () => void;
}

function EditTodoDialog({ todo, open, closeDialog }: EditTodoDialogProps) {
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
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) closeDialog(); }}>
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

export default EditTodoDialog