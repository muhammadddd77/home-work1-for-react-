import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const api = "https://test-swagger-2ph6.onrender.com";

type Catalog = {
  id: number;
  slug: string;
  name: string;
};

const BigCatalogs = () => {
  const [catalogs, setCatalogs] = useState<Catalog[]>([]);
  const navigate = useNavigate();

  async function getCatalogs() {
    try {
      const response = await axios.get(api + "/catalogs");
      setCatalogs(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getCatalogs();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="mb-3 text-center text-4xl font-bold text-[#172B4D]">
          Product Catalogs
        </h1>

        <p className="mb-12 text-center text-gray-500">
          Explore our product categories
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalogs.map((e) => (
            <div key={e.id} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-xl font-bold text-[#347EFF]">
                {e.id}
              </div>
              <h2 className="text-lg font-bold text-[#172B4D]">{e.name}</h2>
              <p className="mt-2 text-sm text-gray-400">{e.slug}</p>
              <button onClick={() => navigate("/catalogs/" + e.id)} className="mt-5 rounded-lg bg-[#347EFF] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600">View Catalog</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

export default BigCatalogs