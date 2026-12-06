import { Link, NavLink } from "react-router"

const Navbar = () => {
  return (
    <header className="bg-white border-b">
      <nav className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between">

        <Link to="/" className="text-2xl font-bold">
          CRUD App
        </Link>

        <div className="flex gap-6">

          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/local-crud">
            Local CRUD
          </NavLink>

          <NavLink to="/mockapi-crud">
            MockAPI
          </NavLink>

        </div>
      </nav>
    </header>
  )
}

export default Navbar