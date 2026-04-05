import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import Layout from "../../components/Layout";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button";
import Skeleton from "../../components/Skeleton";

export default function TransactionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch single transaction
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await API.get(`transactions/${id}/`);
        setData(res.data);
      } catch {
        toast.error("Failed to load transaction");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  // ✅ Delete
  const handleDelete = async () => {
    try {
      await API.delete(`transactions/${id}/`);
      toast.success("Deleted successfully");
      navigate("/transactions");
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <Layout>
      <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">

        {/* 🔥 Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient"></div>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

        <div className="relative z-10 w-full max-w-xl">

          {loading ? <Skeleton />>(
            <p className="text-white text-center">Loading...</p>
          ) : !data ? (
            <p className="text-white text-center">No data found</p>
          ) : (

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8"
            >

              {/* Title */}
              <h2 className="text-2xl font-bold mb-6 text-center">
                Transaction Detail 📄
              </h2>

              {/* Details */}
              <div className="space-y-4">

                <Detail label="Amount" value={`₹${data.amount}`} />
                <Detail label="Category" value={data.category} />
                <Detail label="Type" value={data.type} />
                <Detail label="Date" value={data.date} />

                {data.notes && (
                  <Detail label="Notes" value={data.notes} />
                )}

              </div>

              {/* Actions */}
              <div className="flex justify-between mt-8">

                <Button
                  onClick={() => navigate("/transactions")}
                  className="bg-gray-500 text-white px-4 py-2 rounded-xl hover:scale-105 transition"
                >
                  Back
                </Button>

                <div className="space-x-2">

                  <Button
                    onClick={() => navigate(`/transactions`)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:scale-105 transition"
                  >
                    Edit
                  </Button>

                  <Button
                    onClick={handleDelete}
                    className="bg-red-500 text-white px-4 py-2 rounded-xl hover:scale-105 transition"
                  >
                    Delete
                  </Button>

                </div>

              </div>

            </motion.div>

          )}

        </div>
      </div>
    </Layout>
  );
}

// 🔹 Reusable Detail Row
function Detail({ label, value }) {
  return (
    <div className="flex justify-between border-b pb-2">
      <span className="font-medium text-gray-600">{label}</span>
      <span className="font-semibold text-gray-900">{value}</span>
    </div>
  );
}