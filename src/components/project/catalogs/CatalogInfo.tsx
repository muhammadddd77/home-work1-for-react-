import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"

const api = "https://test-swagger-2ph6.onrender.com"

type Catalog = {
  id: number
  slug: string
  name: string
}

const CatalogInfo = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [catalog, setCatalog] = useState<Catalog | null>(null)

  async function getCatalog() {
    try {
      const response = await axios.get(api + "/catalogs/" + id)
      setCatalog(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getCatalog()
  }, [id])

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">
      <div className="mx-auto max-w-[900px] rounded-xl bg-white p-8 shadow-sm">
        <button onClick={() => navigate("/catalogs")} className="mb-6 text-[#347EFF]">Back</button>
        {catalog && (
          <>
            <h1 className="mb-4 text-3xl font-bold text-[#172B4D]">{catalog.name}</h1>
            <p className="mb-2 text-gray-500">ID: {catalog.id}</p>
            <p className="text-gray-500">Slug: {catalog.slug}</p>
          </>
        )}
      </div>
    </main>
  )
}

export default CatalogInfo