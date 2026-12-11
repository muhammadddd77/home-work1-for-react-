import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="max-w-4xl mx-auto mt-20 p-5">
      <h1 className="text-3xl font-bold text-center mb-3">CRUD Practice</h1>
      <p className="text-gray-500 text-center mb-10">Choose your project</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Link to="/local" className="border rounded-xl p-8 hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-3">Local CRUD</h2>
          <p className="text-gray-500">React + Jotai</p>
          <p className="text-sm mt-5 text-blue-600">Open Project →</p>
        </Link>

        <Link to="/todos" className="border rounded-xl p-8 hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-3">Todo Swagger</h2>
          <p className="text-gray-500">React + Jotai + Axios</p>
          <p className="text-sm mt-5 text-blue-600">Open Project →</p>
        </Link>
      </div>
    </div>
  );
}

export default Home