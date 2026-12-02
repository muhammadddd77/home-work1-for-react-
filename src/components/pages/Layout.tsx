import { useEffect, useState } from "react"
import { Link, Outlet, useNavigate, useLocation } from "react-router"

const Layout = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const [token, setToken] = useState(false)

  useEffect(() => {
    const access_token = localStorage.getItem("access_token")
    if (access_token) {
      setToken(true)
    } else {
      setToken(false)
    }
  }, [location.pathname])

  function Logout() {
    localStorage.removeItem("access_token")
    setToken(false)
    navigate("/login")
  }

  return (
    <div className="p-5">
      <header className="flex gap-5 border-b pb-5">
        <Link to="/">Home</Link>
        <Link to="/catalogs">Catalogs</Link>
        <Link to="/products">Products</Link>
        <Link to="/users">Users</Link>
        {token ? (<button onClick={Logout}>Logout</button> ) : (<Link to="/login">Login</Link>)}
      </header>
      <Outlet />
    </div>
  )
}

export default Layout