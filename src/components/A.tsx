import { useEffect, useState } from "react";
import axios from "axios";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";

export const api = "https://to-dos-api.softclub.tj/api/to-dos";
export const img_url = "https://to-dos-api.softclub.tj/images/";

type Todo = {
  id: number | string;
  name: string;
  description: string;
  isCompleted?: boolean;
  images?: {
    imageName: string;
  }[];
};

const A = () => {
  const [todo, setTodo] = useState<Todo[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<number | string | null>(null);
  const [images, setImages] = useState<File[]>([])

  const navigate = useNavigate();

  async function getTodo() {
    try {
      const { data } = await axios.get(api);
      setTodo(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  function handleEdit(e: Todo) {
    setEditId(e.id);
    setName(e.name);
    setDescription(e.description);
    setOpen(true);
  }

  async function handleDelete(id: number | string) {
    try {
      await axios.delete(api, {
        params: {
          id: id,
        },
      });

      getTodo();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleAdd(e: any) {
    e.preventDefault()

    try {
      const formData = new FormData()
      formData.append("Name", name)
      formData.append("Description", description)

      images.forEach((image) => {
        formData.append("Images", image)
      })

      await axios.post(api, formData);

      setName("");
      setDescription("");
      setImages([]);
      setOpen(false);

      getTodo();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleUpdate(e: any) {
    e.preventDefault();

    try {
      await axios.put(api, {
        name: name,
        description: description,
        id: editId,
      });

      setName("");
      setDescription("");
      setEditId(null);
      setOpen(false);

      getTodo();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getTodo()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">User Todo</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={
            <Button variant="outline" className="mb-6" onClick={() => { setEditId(null); setName(""); setDescription(""); setImages([]);}}>
              Add Todo</Button>} />

          <DialogContent className="sm:max-w-sm">
            <form onSubmit={(e) => {
              if (editId !== null) {
                handleUpdate(e);
              } else {
                handleAdd(e);
              }
            }}>
              <DialogHeader>
                <DialogTitle>
                  {editId !== null ? "Edit Todo" : "Add Todo"}
                </DialogTitle>
                <DialogDescription>
                  Enter your todo information.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <Input placeholder="name" value={name} onChange={(e) => setName(e.target.value)} required />

                <Input placeholder="description" value={description} onChange={(e) => setDescription(e.target.value)} required />

                {editId === null && ( <Input type="file" accept="image/*" required multiple onChange={(e) => setImages(Array.from(e.target.files ?? []))} /> )}
              </div>

              <DialogFooter>
                <DialogClose render={
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                }/>
                <Button type="submit">Save</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {todo.map((e) => {
            return (
              <div key={e.id} className="rounded-xl bg-white p-4 shadow-sm">
                <h1 className="mb-3 text-xl font-semibold text-gray-800">{e.name}</h1>

                {e.images?.map((image, index) => (
                  <img
                    key={index}
                    src={img_url + image.imageName}
                    alt={e.name}
                    className="mb-3 h-48 w-full rounded-lg object-cover"
                  />
                ))}

                <p className="mb-2 text-gray-600">{e.description}</p>
                <p className="mb-4 font-medium text-gray-700">
                  {e.isCompleted ? "Done" : "Undone"}
                </p>

                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => handleDelete(e.id)}>
                    Delete
                  </Button>

                  <Button onClick={() => handleEdit(e)}>
                    Edit
                  </Button>

                  <Button onClick={() => navigate(`/todo/${e.id}`)}>
                   Info
                 </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default A
