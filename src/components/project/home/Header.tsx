import { Link, useLocation } from "react-router-dom";
import logo from "../../../assets/images/image.png";

const Header = () => {
  useLocation();

const token = localStorage.getItem("access_token");
const role = localStorage.getItem("role");

  return (
    <header className="w-full bg-white">
      <div className="mx-auto flex h-[130px] max-w-[1320px] items-center justify-between border-t border-gray-100 px-5">
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="Plumbing X"
            className="w-[200px] object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          <Link
            to="/"
            className="text-base font-medium text-[#172B4D] transition hover:text-blue-500"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-base font-medium text-[#172B4D] transition hover:text-blue-500"
          >
            About
          </Link>

          <Link
            to="/services"
            className="text-base font-medium text-[#172B4D] transition hover:text-blue-500"
          >
            Services
          </Link>

          <Link
            to="/pages"
            className="text-base font-medium text-[#172B4D] transition hover:text-blue-500"
          >
            Pages
          </Link>

          <Link
            to="/catalogs"
            className="text-base font-medium text-[#172B4D] transition hover:text-blue-500"
          >
            Catalogs
          </Link>

          <Link
            to="/products"
            className="text-base font-medium text-[#172B4D] transition hover:text-blue-500"
          >
            Products
          </Link>

          {role === "admin" && (
            <Link
              to="/admin"
              className="text-base font-medium text-[#347EFF] transition hover:text-blue-600"
            >
              Admin Panel
            </Link>
          )}
        </nav>

        {!token ? (
          <Link to="/login" className="rounded-xl bg-[#347EFF] px-7 py-4 text-base font-semibold text-white">
            Login
          </Link>
        ) : role === "admin" ? (
          <Link to="/admin" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#347EFF] text-white">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
            </svg>
          </Link>
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#347EFF] text-white">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
            </svg>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
