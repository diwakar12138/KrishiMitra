
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Contact from "../pages/Contact";
import Profile from "../pages/Profile";
import About from "../pages/About";
import Features from "../pages/Features";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminFarmers from "../pages/admin/AdminFarmers";
import AdminCrops from "../pages/admin/AdminCrops";
import AdminMarketPrices from "../pages/admin/AdminMarketPrices";
import AdminFarmerDetails from "../pages/admin/AdminFarmerDetails";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";
import AdminLayout from "../components/admin/AdminLayout";
import MarketPrices from "../pages/MarketPrices";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
      <Route path="/features" element={<Features />} />

      {/* Farmer Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />


      <Route
        path="/market-prices"
        element={
          <ProtectedRoute>
            <MarketPrices />
          </ProtectedRoute>
        }
      />







      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </AdminRoute>
        }
      />

      <Route
        path="/admin/farmers"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminFarmers />
            </AdminLayout>
          </AdminRoute>
        }
      />

      <Route
        path="/admin/farmers/:id"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminFarmerDetails />
            </AdminLayout>
          </AdminRoute>
        }
      />

      <Route
        path="/admin/crops"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminCrops />
            </AdminLayout>
          </AdminRoute>
        }
      />




      <Route
        path="/admin/market-prices"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminMarketPrices />
            </AdminLayout>
          </AdminRoute>
        }
      />




    </Routes>
  );
}

export default AppRoutes;
