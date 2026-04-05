import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import TransactionPage from "./pages/Transactions/TransactionPage";
import Analytics from "./pages/Analytics/Analytics";
import ProtectedRoute from "./routes/ProtectedRoute";
import TransactionDetail from "./pages/Transactions/TransactionDetail.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/transactions" element={
          <ProtectedRoute>
            <TransactionPage />
          </ProtectedRoute>
        } />

        <Route path="/transactions/:id" element={
          <ProtectedRoute>
            <TransactionDetail />
          </ProtectedRoute>
        } />

        <Route path="/analytics" element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}