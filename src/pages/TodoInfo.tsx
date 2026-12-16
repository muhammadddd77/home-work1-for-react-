import { useParams } from "react-router-dom";
import { useGetTodoByIdQuery, useDeleteTodoImageMutation, useAddTodoImagesMutation } from "@/api/todosApi";

function TodoInfo() {
  const { id } = useParams();
  const { data, isLoading, isError } = useGetTodoByIdQuery(Number(id));
  const [deleteImage, { isLoading: isDeleting }] = useDeleteTodoImageMutation();
  const [addImages, { isLoading: isUploading }] = useAddTodoImagesMutation();

  async function handleDeleteImage(imageId: number) {
    try {
      await deleteImage(imageId).unwrap();
    } catch (error) {
      console.log(error);
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));

    try {
      await addImages({ id: Number(id), formData }).unwrap();
    } catch (error) {
      console.log(error);
    }

    e.target.value = "";
  }

  if (isLoading) return <h1>Loading...</h1>;
  if (isError || !data) return <h1>Error!</h1>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{data.name}</h1>
      <p>{data.description}</p>
      <p>Priority: {data.priority}</p>
      <p>Status: {data.isCompleted ? "Completed" : "Active"}</p>
      <p>User ID: {data.userId}</p>

      <input type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif" disabled={isUploading} onChange={handleUpload} className="mt-4 block rounded-lg border p-3" />
      {isUploading && <p>Uploading...</p>}

      <div className="mt-4 flex flex-wrap gap-4">
        {data.images?.map((image) => (
          <div key={image.id}>
            <img src={image.url} alt={data.name} className="h-32 w-32 rounded-lg object-cover" />
            <button disabled={isDeleting} onClick={() => handleDeleteImage(image.id)} className="mt-2 w-full rounded-lg bg-red-100 px-3 py-1 text-red-600 disabled:opacity-50">
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoInfo;