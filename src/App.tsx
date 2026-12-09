import { Routes, Route } from "react-router-dom";
import Todos from "./components/features/todos/Todos";
import TodoInfo from "./components/features/todos/TodoInfo";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Todos />} />
      <Route path="/todos/:id" element={<TodoInfo />} />
    </Routes>
  );
}

export default App