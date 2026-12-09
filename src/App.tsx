import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./components/app/store";
import type { Todo } from "./types/todo";
import { getTodos, deleteTodos, addTodos, editTodos } from "./components/features/todos/todosSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading } = useSelector((state: RootState) => state.todos);

  const [addOpen, setAddOpen] = useState(false);
  const [addName, setAddName] = useState("");
  const [addDescription, setAddDescription] = useState("");
  const [addImage, setAddImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const [editOpen, setEditOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    dispatch(getTodos());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-3xl font-bold">Todos</h1>

        <Button onClick={() => { setAddName(""); setAddDescription(""); setAddImage(null); setPreview(""); setAddOpen(true); }} className="mb-5">Add Todo</Button>

        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Add Todo</DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <Input placeholder="Name" value={addName} onChange={(e) => setAddName(e.target.value)} />
              <Input placeholder="Description" value={addDescription} onChange={(e) => setAddDescription(e.target.value)} />
              <Input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => { const file = e.target.files?.[0]; if (file) { setAddImage(file); setPreview(URL.createObjectURL(file)); } }} />

              {preview && <img src={preview} alt="Preview" className="h-32 w-full rounded-lg object-cover" />}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
              <Button disabled={!addName.trim() || !addDescription.trim() || !addImage} onClick={() => {
                if (addImage) {
                  dispatch(addTodos({ name: addName, description: addDescription, image: addImage }));
                  setAddOpen(false);
                  setAddName("");
                  setAddDescription("");
                  setAddImage(null);
                  setPreview("");
                }
              }}>Add</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Edit Todo</DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <Input placeholder="Name" value={editName} onChange={(e) => setEditName(e.target.value)} />
              <Input placeholder="Description" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
              <Button onClick={() => {
                if (selectedTodo) {
                  dispatch(editTodos({ ...selectedTodo, name: editName, description: editDescription }));
                  setEditOpen(false);
                  setSelectedTodo(null);
                }
              }}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {isLoading ? (
          <h2 className="text-center text-xl">Loading...</h2>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {data.map((todo) => (
              <div key={todo.id} className="rounded-xl border bg-white p-5 shadow-sm">
                <h2 className="text-xl font-bold">{todo.name}</h2>

                {todo.images?.map((image) => (
                  <img key={image.id} src={image.url} alt={todo.name} className="mt-3 h-40 w-full rounded-lg object-cover" />
                ))}

                <p className="mt-2 text-gray-500">{todo.description}</p>
                <p className="mt-3 text-sm font-medium">{todo.isCompleted ? "Completed" : "Not completed"}</p>

                <div className="mt-4 flex gap-2">
                  <Button variant="outline" onClick={() => { setSelectedTodo(todo); setEditName(todo.name); setEditDescription(todo.description); setEditOpen(true); }}>Edit</Button>
                  <Button onClick={() => dispatch(deleteTodos(todo.id))} variant="destructive">Delete</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App