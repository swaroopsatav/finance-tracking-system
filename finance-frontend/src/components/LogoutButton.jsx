import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function LogoutButton({ className = "" }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleLogout}
      className={`
        flex items-center justify-center gap-2
        bg-gradient-to-r from-red-500 to-red-700
        text-white px-4 py-2 rounded-xl shadow
        hover:shadow-lg transition duration-300
        ${className}
      `}
    >
      {/* Icon */}
      <span>🚪</span>

      {/* Text */}
      Logout
    </motion.button>
  );
}