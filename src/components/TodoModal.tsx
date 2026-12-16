import { useEffect, useState, type FormEvent } from "react";
import { useAddTodosMutation, useEditTodosMutation } from "@/api/todosApi";
import type { Todo } from "@/types/todo";

type Props = {
  open: boolean;
  todo: Todo | null;
  onClose: () => void;
};

function TodoModal({ open, todo, onClose }: Props) {
  const [addTodo, { isLoading: isAdding }] = useAddTodosMutation();
  const [editTodo, { isLoading: isEditing }] = useEditTodosMutation();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [userId, setUserId] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [dueDate, setDueDate] = useState("");
  const [images, setImages] = useState<File[]>([]);

  useEffect(() => {
    setName(todo?.name ?? "");
    setDescription(todo?.description ?? "");
    setUserId(todo ? String(todo.userId) : "");
    setPriority(todo?.priority ?? "medium");
    setDueDate(todo?.dueDate ?? "");
    setImages([]);
  }, [todo, open]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      if (todo) {
        await editTodo({ id: todo.id, name: name.trim(), description: description.trim(), userId: Number(userId), priority, dueDate: dueDate || undefined }).unwrap();
      } else {
        const formData = new FormData();
        formData.append("name", name.trim());
        formData.append("description", description.trim());
        formData.append("userId", userId);
        formData.append("priority", priority);
        if (dueDate) formData.append("dueDate", dueDate);
        images.forEach((image) => formData.append("images", image));
        await addTodo(formData).unwrap();
      }

      onClose();
    } catch (error) {
      console.log(error);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form onSubmit={handleSubmit} className="max-h-[90vh] w-full max-w-md space-y-4 overflow-y-auto rounded-xl bg-white p-6">
        <h2 className="text-xl font-bold">{todo ? "Edit Todo" : "Add Todo"}</h2>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full rounded-lg border p-3" />
        <textarea required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full rounded-lg border p-3" />
        <input required type="number" min="1" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="User ID" className="w-full rounded-lg border p-3" />
        <select value={priority} onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")} className="w-full rounded-lg border p-3">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full rounded-lg border p-3" />

        {!todo && (
          <input required type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            if (files.some((file) => file.size > 1024 * 1024)) {
              alert("Каждая картинка должна быть меньше 1 МБ");
              e.target.value = "";
              setImages([]);
              return;
            }
            setImages(files);
          }} className="w-full rounded-lg border p-3" />
        )}

        <button disabled={isAdding || isEditing} className="w-full rounded-lg bg-blue-600 p-3 text-white disabled:opacity-50">
          {isAdding || isEditing ? "Saving..." : todo ? "Save" : "Add Todo"}
        </button>
        <button type="button" onClick={onClose} className="w-full rounded-lg bg-gray-200 p-3">Cancel</button>
      </form>
    </div>
  );
}

export default TodoModal;