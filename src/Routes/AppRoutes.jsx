import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "../components/common/ProtectedRoute";
import { useAuth } from "../contexts/AuthContext";

// General
import Home from "../Pages/User/Homepage";
import Login from "../components/Login";
import Register from "../components/Register";

// Vendor
import AddProduct from "../Pages/Vendor/AddProduct";
import VendorProfile from "../Pages/Vendor/Profile";
import VendorDashboard from "../Pages/Vendor/Dashboard";
import VendorProducts from "../Pages/Vendor/Products";

// Customer
import CustomerDashboard from "../Pages/Customer/Dashboard";

// Admin
import AdminDashboard from "../Pages/Admin/Dashboard";

export default function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Auth - redirect if already logged in */}
      <Route 
        path="/login" 
        element={
          isAuthenticated ? <Navigate to="/" replace /> : <Login />
        } 
      />
      <Route 
        path="/register" 
        element={
          isAuthenticated ? <Navigate to="/" replace /> : <Register />
        } 
      />

      {/* Vendor Routes - protected */}
      <Route
        path="/vendor/dashboard"
        element={
          <ProtectedRoute allowedRoles={["vendor"]}>
            <VendorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/products"
        element={
          <ProtectedRoute allowedRoles={["vendor"]}>
            <VendorProducts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/profile"
        element={
          <ProtectedRoute allowedRoles={["vendor"]}>
            <VendorProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/add-product"
        element={
          <ProtectedRoute allowedRoles={["vendor"]}>
            <AddProduct />
          </ProtectedRoute>
        }
      />

      {/* Customer Routes - protected */}
      <Route
        path="/customer/dashboard"
        element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes - protected */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}