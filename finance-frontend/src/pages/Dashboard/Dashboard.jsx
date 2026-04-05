import { useEffect, useState } from "react";
import API from "../../api/axios";
import Layout from "../../components/Layout";
import Card from "../../components/ui/Card";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import Skeleton from "../../components/Skeleton.jsx";

export default function Dashboard() {
  const { role } = useAuth(); // 🔥 role

  const [summary, setSummary] = useState({
    total_income: 0,
    total_expense: 0,
    balance: 0,
  });

  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const summaryRes = await API.get("analytics/summary/");
        const recentRes = await API.get("analytics/recent/");

        setSummary(summaryRes.data);
        setRecent(recentRes.data);

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Layout>
      <div className="relative min-h-screen p-6 overflow-hidden">

        {/* 🔥 Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient"></div>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

        <div className="relative z-10">

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-white mb-8"
          >
            Dashboard 📊
          </motion.h1>

          {/* SUMMARY CARDS */}
          {loading ? <Skeleton/>>(
            <p className="text-white">Loading...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <Card
                title="Total Income"
                value={`₹${summary.total_income}`}
                color="green"
                icon="💰"
              />

              <Card
                title="Total Expense"
                value={`₹${summary.total_expense}`}
                color="red"
                icon="💸"
              />

              <Card
                title="Balance"
                value={`₹${summary.balance}`}
                color="blue"
                icon="📈"
              />

            </div>
          )}

          {/* RECENT ACTIVITY */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 mt-6"
          >
            <h2 className="text-lg font-semibold mb-4">
              Recent Activity
            </h2>

            {recent.length === 0 ? (
              <p>No recent transactions</p>
            ) : (
              <div className="space-y-3">

                {recent.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between items-center border-b pb-2"
                  >

                    <div>
                      <p className="font-medium">{t.category}</p>
                      <p className="text-sm text-gray-500">{t.date}</p>
                    </div>

                    <span
                      className={`font-semibold ${
                        t.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {t.type === "income" ? "+" : "-"} ₹{t.amount}
                    </span>

                  </div>
                ))}

              </div>
            )}

          </motion.div>

        </div>
      </div>
    </Layout>
  );
}