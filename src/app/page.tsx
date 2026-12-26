import { addData, deleteData, getData, User, updateData } from "./api";

const Page = async () => {
  const data = await getData();

  return (
    <div className="p-6">
      <form action={addData} className="flex gap-2">
        <input type="text" name="name" placeholder="name" className="border p-2" />
        <input type="text" name="age" placeholder="age" className="border p-2" />
        <button type="submit" className="border px-4">
          submit
        </button>
      </form>

      {data?.data?.map((e: User) => {
        return (
          <div key={e.id} className="mt-4 border p-4">
            <h1>{e.name}</h1>
            <p>{e.age}</p>

            <form action={updateData.bind(null, e.id)} className="flex gap-2">
              <input type="text" name="name" defaultValue={e.name} className="border p-2" />
              <input type="number" name="age" defaultValue={e.age} className="border p-2" />
              <button type="submit" className="border px-4">
                Edit
              </button>
            </form>

            <button
              onClick={async () => {
                "use server";
                await deleteData(e.id);
              }}
              className="mt-2 border px-4"
            >
              delete
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Page;
