import { Outlet } from "react-router"
import Navbar from "./Navbar"

const Layout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-5 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout