import { RouterProvider } from "react-router"
import { router } from "./components/app/router"

function App() {
  return <RouterProvider router={router} />
}

export default App