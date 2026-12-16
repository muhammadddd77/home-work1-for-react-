import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import TodoInfo from "@/pages/TodoInfo";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/todo/:id" element={<TodoInfo />} />
    </Routes>
  );
}

export default App;