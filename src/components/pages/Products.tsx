import axios from "axios"
import { useEffect, useState } from "react"

const productApi = "https://test-swagger-2ph6.onrender.com/products"
const catalogApi = "https://test-swagger-2ph6.onrender.com/catalogs"

type Product = {
  id: number;
  name: string;
  image: string;
}

type Catalog = {
  id: number;
  name: string;
}

const Products = () => {
  const [data, setData] = useState<Product[]>([])
  const [catalog, setCatalog] = useState<Catalog[]>([])

  const [catalogId, setCatalogId] = useState("")

  const [dataTotalPage, setDataTotalPage] = useState(1)
  const [dataLimit, setDataLimit] = useState(5)
  const [dataPage, setDataPage] = useState(1)

  const [search, setSearch] = useState("")

  async function GetProducts() {
    let url =
      productApi + `?page=${dataPage}&limit=${dataLimit}&search=${search}`;

    if (catalogId) {
      url += `&catalogId=${catalogId}`;
    }

    const { data } = await axios.get(url, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("access_token"),
      },
    });

    setData(data.data);
    setDataTotalPage(data.totalPages);

    if (dataPage > data.totalPages) {
      setDataPage(data.totalPages);
    }
  }

  async function GetCatalog() {
    const { data } = await axios.get(catalogApi)
    setCatalog(data)
  }

  useEffect(() => {
    GetProducts();
  }, [dataPage, dataLimit, search, catalogId]);

  useEffect(() => {
    GetCatalog()
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Products</h1>

      <div className="flex flex-wrap gap-3 mb-5">
        <input className="border border-gray-300 px-4 py-2 rounded-lg outline-none" type="text" placeholder="Search..." value={search} onChange={(e) => {
            setSearch(e.target.value);
            setDataPage(1);
          }}
        />

        <select className="border border-gray-300 px-4 py-2 rounded-lg" value={catalogId} onChange={(e) => {
            setCatalogId(e.target.value);
            setDataPage(1);
          }}
        >
          <option value="">All Catalogs</option>

          {catalog.map((e) => {
            return (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            );
          })}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((e) => {
          return (
            <div key={e.id} className="border border-gray-200 p-5 rounded-xl flex flex-col gap-3">
              <h2 className="text-gray-500">ID: {e.id}</h2>
              <h1 className="text-2xl font-bold">{e.name}</h1>
              {e.image && (<img className="w-full h-48 object-contain" src={e.image} alt={e.name} />)}
            </div>)})}
      </div>

      <div className="flex flex-wrap items-center gap-5 mt-7">
        <select className="border border-gray-300 px-3 py-2 rounded-lg" value={dataLimit} onChange={(e) => {
           setDataLimit(+e.target.value)
           setDataPage(1)}}>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
        </select>

        <div className="flex flex-wrap gap-2">
          {Array(dataTotalPage).fill(0).map((_, i) => i + 1).map((e) => {
              return (
                <button key={e} onClick={() => setDataPage(e)} className={`px-4 py-2 border rounded-lg ${dataPage === e? "bg-black text-white border-black": "border-gray-300 hover:bg-gray-100"}`}>{e}</button>)})}
        </div>
      </div>
    </div>
  )
}

export default Products