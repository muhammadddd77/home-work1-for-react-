import { lazy, Suspense } from "react"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

const Layout = lazy(() => import("./components/pages/Layout"))
const Home = lazy(() => import("./components/pages/Home"))
const Login = lazy(() => import("./components/pages/Login"))
const Auth = lazy(() => import("./components/pages/Auth"))
const Catalogs = lazy(() => import("./components/pages/Catalogs"))
const Products = lazy(() => import("./components/pages/Products"))
const Users = lazy(() => import("./components/pages/Users"))
const UserById = lazy(() => import("./components/pages/UserById"))

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "catalogs",
        element: <Catalogs />,
      },
      {
        element: <Auth />,
        children: [
          {
            path: "products",
            element: <Products />,
          },
          {
            path: "users",
            element: <Users />,
          },
          {
            path: "users/:id",
            element: <UserById />,
          },
        ],
      },
    ],
  },
])

function App() {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App