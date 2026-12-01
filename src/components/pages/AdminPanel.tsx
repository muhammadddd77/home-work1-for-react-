import { useNavigate, Navigate } from "react-router-dom";

const AdminPanel = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("role");
    navigate("/");
  }

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#172B4D]">
            Admin Panel
          </h1>

          <button onClick={logout} className="rounded-lg bg-red-500 px-5 py-3 text-white hover:bg-red-600">
            Logout
          </button>
        </div>

        <div className="mt-10 rounded-xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#172B4D]">
            Welcome, Admin!
          </h2>

          <p className="mt-3 text-gray-500">
            Manage your website from this dashboard.
          </p>

          <button onClick={() => navigate("/catalogs")} className="mt-6 rounded-lg bg-[#347EFF] px-5 py-3 text-white hover:bg-blue-600">
            Manage Catalogs
          </button>
        </div>
      </div>
    </main>
  );
};

export default AdminPanel;