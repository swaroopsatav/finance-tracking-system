import { useEffect, useState } from "react";
import API from "../../api/axios";
import Layout from "../../components/Layout";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Skeleton from "../../components/Skeleton";
import { Link } from "react-router-dom";

export default function TransactionPage() {
  const { role } = useAuth(); // 🔥 ROLE

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "income",
    date: "",
  });

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    type: "",
    category: "",
    start_date: "",
    end_date: "",
  });

  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  // ✅ FETCH
  const fetchData = async (url = "transactions/") => {
    try {
      setLoading(true);

      const query = new URLSearchParams(filters).toString();
      const finalURL = url.includes("?") ? url : `${url}?${query}`;

      const res = await API.get(finalURL);

      const transactions = Array.isArray(res.data)
        ? res.data
        : res.data.results || [];

      setData(transactions);
      setNextPage(res.data.next || null);
      setPrevPage(res.data.previous || null);

    } catch {
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ SAVE
  const save = async () => {
    if (!form.amount || !form.category || !form.date) {
      return toast.error("All fields are required");
    }

    try {
      const payload = {
        amount: parseFloat(form.amount),
        category: form.category,
        type: form.type,
        date: form.date,
      };

      if (editId) {
        await API.put(`transactions/${editId}/`, payload);
        toast.success("Updated successfully");
      } else {
        await API.post("transactions/", payload);
        toast.success("Transaction added");
      }

      setForm({ amount: "", category: "", type: "income", date: "" });
      setEditId(null);
      fetchData();

    } catch (err) {
      console.log(err.response?.data);
      toast.error("Error saving transaction");
    }
  };

  const edit = (t) => {
    setForm({
      amount: t.amount,
      category: t.category,
      type: t.type,
      date: t.date,
    });
    setEditId(t.id);
  };

  const remove = async (id) => {
    try {
      await API.delete(`transactions/${id}/`);
      toast.success("Deleted");
      fetchData();
    } catch {
      toast.error("Delete failed");
    }
  };

  // ✅ EXPORT
  const exportCSV = async () => {
    const res = await API.get("transactions/export_csv/", {
      responseType: "blob",
    });

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
  };

  const exportJSON = async () => {
    const res = await API.get("transactions/export_json/");
    const blob = new Blob([JSON.stringify(res.data, null, 2)]);
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "transactions.json");
    document.body.appendChild(link);
    link.click();
  };

  // ✅ IMPORT
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    await API.post("transactions/import_csv/", formData);
    toast.success("Imported");
    fetchData();
  };

  return (
    <Layout>
      <div className="relative min-h-screen p-6 overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient"></div>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

        <div className="relative z-10">

          <h1 className="text-3xl font-bold text-white mb-6">
            Transactions 💰
          </h1>

          {/* FILTER UI */}
          <div className="bg-white/80 p-4 rounded-2xl mb-6">
            <div className="grid md:grid-cols-5 gap-4">

              <select onChange={(e)=>setFilters({...filters,type:e.target.value})}>
                <option value="">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <Input placeholder="Category"
                onChange={(e)=>setFilters({...filters,category:e.target.value})}
              />

              <Input type="date"
                onChange={(e)=>setFilters({...filters,start_date:e.target.value})}
              />

              <Input type="date"
                onChange={(e)=>setFilters({...filters,end_date:e.target.value})}
              />

              <Button onClick={()=>fetchData()} className="bg-blue-500 text-white">
                Apply
              </Button>

            </div>
          </div>

          {/* 🔐 ACTION BUTTONS */}
          {role !== "viewer" && (
            <div className="flex gap-3 mb-6">
              <Button onClick={exportCSV} className="bg-green-500 text-white px-4 py-2 rounded-xl">
                Export CSV
              </Button>

              <Button onClick={exportJSON} className="bg-blue-500 text-white px-4 py-2 rounded-xl">
                Export JSON
              </Button>

              <label className="bg-purple-500 text-white px-4 py-2 rounded-xl cursor-pointer">
                Import CSV
                <Input type="file" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          )}

          {/* 🔐 FORM */}
          {role !== "viewer" && (
            <motion.div className="bg-white/80 p-6 rounded-2xl mb-6">

              <div className="grid md:grid-cols-4 gap-4">
                <Input placeholder="Amount"
                  value={form.amount}
                  onChange={(e)=>setForm({...form,amount:e.target.value})}
                />

                <Input placeholder="Category"
                  value={form.category}
                  onChange={(e)=>setForm({...form,category:e.target.value})}
                />

                <select
                  value={form.type}
                  onChange={(e)=>setForm({...form,type:e.target.value})}
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>

                <Input type="date"
                  value={form.date}
                  onChange={(e)=>setForm({...form,date:e.target.value})}
                />
              </div>

              <Button onClick={save} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-xl">
                {editId ? "Update" : "Add"}
              </Button>

            </motion.div>
          )}

          {/* TABLE */}
          <div className="bg-white/80 p-6 rounded-2xl">

            {loading ? <Skeleton/>><p>Loading...</p> : (

              <table className="w-full">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map((t) => (
                    <tr key={t.id}>

                      <td>{t.category}</td>
                      <td>₹{t.amount}</td>

                      <td className={t.type === "income" ? "text-green-600" : "text-red-600"}>
                        {t.type}
                      </td>

                      <td>{t.date}</td>

                      <td>
                        {role !== "viewer" && (
                          <>
                            <Button onClick={()=>edit(t)} className="text-blue-500">Edit</Button>
                            <Button onClick={()=>remove(t.id)} className="text-red-500 ml-2">Delete</Button>
                          </>
                        )}
                            <Link to={`/transactions/${t.id}`} className="text-green-500">View
                            </Link>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            )}

            {/* PAGINATION */}
            <div className="flex justify-between mt-4">
              <Button disabled={!prevPage} onClick={()=>fetchData(prevPage)}>
                Previous
              </Button>

              <Button disabled={!nextPage} onClick={()=>fetchData(nextPage)}>
                Next
              </Button>
            </div>

          </div>

        </div>
      </div>
    </Layout>
  );
}