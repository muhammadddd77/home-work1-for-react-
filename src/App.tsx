import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/features/home/Home";
import People from "./components/features/local/People";
import Todos from "./components/features/todoSwagger/Todos";
import TodoInfo from "./components/features/todoSwagger/TodoInfo";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/local" element={<People />} />
        <Route path="/todos" element={<Todos />} />
        <Route path="/todos/:id" element={<TodoInfo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;