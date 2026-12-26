import { getData } from "./api";

export const dynamic = "force-dynamic";

async function Page() {
  const data = await getData();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Users</h1>

      {data?.map((e) => {
        return (
          <div key={e.id} className="mt-4 rounded-lg border p-4">
            <h2 className="text-xl font-bold">{e.name}</h2>
            <p>Возраст: {e.age}</p>
            <p>{e.status ? "Активный" : "Неактивный"}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Page;
