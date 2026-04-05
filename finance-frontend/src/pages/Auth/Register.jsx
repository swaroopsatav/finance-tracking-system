import { useState } from "react";
import API from "../../api/axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Skeleton from "../../components/Skeleton.jsx";


export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "viewer",
  });

  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!form.username || !form.email || !form.password) {
      return toast.error("All fields are required");
    }

    setLoading(true);

    try {
      await API.post("users/register/", form);
      toast.success("Registered successfully 🎉");
      navigate("/");
    } catch {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-screen items-center justify-center overflow-hidden">

      {/* 🔥 Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient"></div>

      {/* Blur overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Account 🚀
        </h2>

        <Input
          placeholder="Username"
          className="w-full p-2 border mb-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <Input
          placeholder="Email"
          className="w-full p-2 border mb-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <Input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <select
          className="w-full p-2 border mb-4 rounded-xl"
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="viewer">Viewer</option>
          <option value="analyst">Analyst</option>
          <option value="admin">Admin</option>
        </select>

        <Button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white p-2 rounded-xl shadow hover:scale-105 transition"
        >
          {loading ? <Skeleton/>>"Registering..." : "Register"}
        </Button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}