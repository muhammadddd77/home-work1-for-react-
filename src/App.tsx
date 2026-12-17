import { useState } from "react";
import { Link, Route, Routes } from "react-router";
import PaginationTodos from "./components/PaginationTodos";
import InfiniteTodos from "./components/InfiniteTodos";
import TodoForm from "./components/TodoForm";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-4xl p-4">
      <div className="mb-4 flex items-center gap-4">
        <Link to="/">Страницы</Link>
        <Link to="/scroll">Скролл</Link>
        <button onClick={() => setOpen(true)}>Добавить</button>
      </div>

      <Routes>
        <Route path="/" element={<PaginationTodos />} />
        <Route path="/scroll" element={<InfiniteTodos />} />
      </Routes>

      {open && <TodoForm onClose={() => setOpen(false)} />}
    </div>
  );
}