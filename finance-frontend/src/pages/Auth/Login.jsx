import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Skeleton from "../../components/Skeleton.jsx";


export default function Login() {
  const { login } = useAuth(); // ✅ must exist
  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!data.username || !data.password) {
      return toast.error("All fields are required");
    }

    try {
      setLoading(true);

      const res = await API.post("users/login/", data);

      // 🔥 IMPORTANT: pass both token + role
      login(res.data.token, res.data.role);

      toast.success("Welcome back 🎉");

      navigate("/dashboard");

    } catch (err) {
      console.log(err.response?.data);
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-screen items-center justify-center overflow-hidden">

      {/* 🔥 Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient"></div>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Welcome Back 👋
        </h2>

        {/* Username */}
        <Input
          placeholder="Username"
          value={data.username}
          onChange={(e) =>
            setData({ ...data, username: e.target.value })
          }
          className="w-full p-2 border mb-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Password */}
        <Input
          type="password"
          placeholder="Password"
          value={data.password}
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
          className="w-full p-2 border mb-4 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Button */}
        <Button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white p-2 rounded-xl shadow hover:scale-105 transition"
        >
          {loading ? <Skeleton/>>"Logging in..." : "Login"}
        </Button>

        {/* Register */}
        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">
            Register
          </Link>
        </p>

      </motion.div>
    </div>
  );
}