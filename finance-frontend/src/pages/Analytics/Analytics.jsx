import { useEffect, useState } from "react";
import API from "../../api/axios";
import Layout from "../../components/Layout";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { motion } from "framer-motion";
import Card from "../../components/ui/Card";
import Skeleton from "../../components/Skeleton.jsx";



const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#f59e0b", "#8b5cf6"];

export default function Analytics() {
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const catRes = await API.get("analytics/category/");
        const monthRes = await API.get("analytics/monthly/");

        setCategoryData(catRes.data);
        setMonthlyData(monthRes.data);

      } catch {
        console.log("Error loading analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <Layout>
      <div className="relative min-h-screen p-6 overflow-hidden">

        {/* 🔥 Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient"></div>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

        <div className="relative z-10">

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-white mb-8"
          >
            Analytics 📊
          </motion.h1>

          {loading ? <Skeleton/>>(
            <p className="text-white">Loading...</p>
          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* 📊 Category Pie Chart */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl"
              >
                <h2 className="text-lg font-semibold mb-4">
                  Category Breakdown
                </h2>

                <PieChart width={300} height={300}>
                  <Pie
                    data={categoryData}
                    dataKey="total"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                  >
                    {categoryData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </motion.div>

              {/* 📈 Monthly Bar Chart */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl"
              >
                <h2 className="text-lg font-semibold mb-4">
                  Monthly Summary
                </h2>

                <BarChart width={400} height={300} data={monthlyData}>
                  <XAxis dataKey="date__month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="total" fill="#3b82f6" />
                </BarChart>
              </motion.div>

            </div>
          )}

        </div>
      </div>
    </Layout>
  );
}