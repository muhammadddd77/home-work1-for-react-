import { useEffect, useState } from "react";
import axios from "axios";

const api = "https://test-swagger-2ph6.onrender.com/products";

type Product = {
  id: number;
  catalogId: number;
  name: string;
  price: number;
  unit: string;
  currency: string;
  inStock: boolean;
  discount: boolean;
  image: string;
};

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [dataTotalPage, setDataTotalPage] = useState(1);
  const [dataLimit, setDataLimit] = useState(8);
  const [dataPage, setDataPage] = useState(1);

  async function getProducts() {
    try {
      const response = await axios.get(
        api + "?page=" + dataPage + "&limit=" + dataLimit,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("access_token"),
          },
        }
      );

      setProducts(response.data.data);
      setDataTotalPage(response.data.totalPages);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getProducts();
  }, [dataPage, dataLimit]);

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="mb-3 text-center text-4xl font-bold text-[#172B4D]">
          Our Products
        </h1>

        <p className="mb-12 text-center text-gray-500">
          Explore our products
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((e) => (
            <div key={e.id} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <img src={e.image} alt={e.name} className="mb-4 h-48 w-full rounded-lg object-cover" />

              <h2 className="text-lg font-bold text-[#172B4D]">
                {e.name}
              </h2>

              <p className="mt-3 text-xl font-bold text-[#347EFF]">
                {e.price} {e.currency}
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Unit: {e.unit}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {e.inStock ? "In Stock" : "Out of Stock"}
              </p>

              {e.discount && (
                <p className="mt-2 text-sm font-semibold text-red-500">
                  Discount
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">

          <div>
            <select value={dataLimit} onChange={(e) => { setDataLimit(Number(e.target.value)); setDataPage(1);}} className="rounded-lg border border-gray-300 px-4 py-2">
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </div>

          <div className="flex gap-2">
            {Array.from({ length: dataTotalPage }, (_, i) => i + 1).map((e) => (
              <button key={e} onClick={() => setDataPage(e)} className={`rounded-xl border px-4 py-2 ${
                  dataPage === e ? "bg-[#347EFF] text-white" : "bg-white text-gray-700 hover:bg-gray-100" }`}>{e}</button>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default Products;