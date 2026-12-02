import { Link } from "react-router"

const Home = () => {
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Home Page</h1>
      <div className="flex gap-5">
        <Link to="/catalogs" className="border p-3 rounded">Catalogs</Link>
        <Link to="/products" className="border p-3 rounded">Products</Link>
          <Link to="/users" className="border p-3 rounded">Users</Link>
      </div>
    </div>
  )
}

export default Home