import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItem = (path, label) => (
    <Link
      to={path}
      className={`block px-4 py-2 rounded-xl transition ${
        pathname === path
          ? "bg-white text-black font-semibold"
          : "text-white hover:bg-white/20"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <div className="flex min-h-screen">

      {/* 🔥 Sidebar */}
      <div className="w-64 bg-gradient-to-b from-blue-600 via-purple-600 to-pink-600 text-white p-4 flex flex-col">

        <h2 className="text-2xl font-bold mb-6 text-center">
          💰 FinanceApp
        </h2>

        <nav className="space-y-2 flex-1">
          {navItem("/dashboard", "Dashboard")}
          {navItem("/transactions", "Transactions")}
          {navItem("/analytics", "Analytics")}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl transition"
        >
          Logout
        </button>
      </div>

      {/* 🔹 Main Content */}
      <div className="flex-1 flex flex-col">

        {/* 🔝 Top Navbar */}
        <div className="bg-white/80 backdrop-blur-md shadow p-4 flex justify-between items-center">

          <h1 className="text-xl font-semibold capitalize">
            {pathname.replace("/", "") || "dashboard"}
          </h1>

          <span className="text-gray-600 text-sm">
            Welcome 👋
          </span>

        </div>

        {/* 📄 Page Content */}
        <div className="flex-1 p-6 bg-gray-100 overflow-auto">
          {children}
        </div>

      </div>
    </div>
  );
}