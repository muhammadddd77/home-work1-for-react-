import { createBrowserRouter } from "react-router"

import Layout from "../../components/Layout/Layout"

import Home from "../pages/Home"
import LocalCrud from "../pages/LocalCrud"
import MockApiCrud from "../pages/MockApiCrud"
import NotFound from "../pages/NotFound"

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/local-crud",
        element: <LocalCrud />,
      },
      {
        path: "/mockapi-crud",
        element: <MockApiCrud />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
])