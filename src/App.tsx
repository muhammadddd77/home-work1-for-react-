import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Loading from "./components/Loading";

const Layout = lazy(() => import("./components/Layout"));
const BigHome = lazy(() => import("./components/project/home/BigHome"));
const BigAbout = lazy(() => import("./components/project/about/BigAbout"));
const BigServices = lazy(() => import("./components/services/BigServices"));
const Login = lazy(() => import("./components/Login"));
const Auth = lazy(() => import("./components/pages/Auth"));
const NotFound = lazy(() => import("./components/NotFound"));
const BigPages = lazy(() => import("./components/pages/BigPages"));
const BigCatalogs = lazy(() => import("./components/project/catalogs/BigCatalogs"))
const CatalogInfo = lazy(() => import("./components/project/catalogs/CatalogInfo"),)
const AdminPanel = lazy(() => import("./components/pages/AdminPanel"));
const Products = lazy(() => import("./components/pages/Products"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <BigHome />,
      },
      {
        path: "about",
        element: (
          <Auth>
            <BigAbout />
          </Auth>
        ),
      },
      {
        path: "services",
        element: (
          <Auth>
            <BigServices />
          </Auth>
        ),
      },
      {
        path: "pages",
        element: (
          <Auth>
            <BigPages />
          </Auth>
        ),
      },
      {
        path: "catalogs",
        element: <BigCatalogs />,
      },
      {
        path: "catalogs/:id",
        element: <CatalogInfo />,
      },
      {
        path: "admin",
        element: (
          <Auth>
            <AdminPanel />
          </Auth>
        ),
      },
      {
        path: "products",
        element: (
          <Auth>
            <Products />
          </Auth>
        ),
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: (
      <Auth>
        <NotFound />
      </Auth>
    ),
  },
]);

const App = () => {
  return (
    <Suspense fallback={<Loading />}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App