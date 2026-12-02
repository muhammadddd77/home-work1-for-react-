import axios from "axios"
import { useEffect, useState } from "react"

const api = "https://test-swagger-2ph6.onrender.com/catalogs"

type Catalog = {
  id: number
  name: string
}

const Catalogs = () => {
  const [catalog, setCatalog] = useState<Catalog[]>([])

  async function GetCatalog() {
    const { data } = await axios.get(api)
    setCatalog(data)
  }

  useEffect(() => {
    GetCatalog()
  }, [])

  return (
    <div>
      <div className="grid grid-cols-4 gap-5">
        {catalog.map((e) => {
          return (
            <div key={e.id} className="border p-5 rounded">
              <h2>ID: {e.id}</h2>
              <h2>Name: {e.name}</h2>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Catalogs