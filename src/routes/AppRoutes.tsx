// src/routes/AppRoutes.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

// Import các trang
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import Login from '../components/Login';
import Register from '@/components/Register';
import type { JSX } from 'react';

// Simple inline AdminDashboard component because '../pages/admin/Dashboard' does not exist yet
const AdminDashboard = (): JSX.Element => (
  <div style={{ padding: 40, textAlign: 'center' }}>Admin Dashboard</div>
);

// Inline fallback NotFound component because '../pages/NotFound' module is missing
const NotFound = (): JSX.Element => <div style={{ padding: 40, textAlign: 'center' }}>404 - Page not found</div>;

// Protected Route Component
const ProtectedRoute = ({ 
  children, 
  requireAdmin = false 
}: { 
  children: JSX.Element; 
  requireAdmin?: boolean;
}) => {
  const { isAuthenticated, user } = useAuthStore();

  // Chưa đăng nhập → chuyển về Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Yêu cầu quyền Admin nhưng user không phải admin
  if (requireAdmin && user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* ==================== PUBLIC ROUTES ==================== */}
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:slug" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ==================== PROTECTED ROUTES ==================== */}
      <Route 
        path="/checkout" 
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } 
      />

      {/* ==================== ADMIN ROUTES ==================== */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requireAdmin={true}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />

      {/* ==================== 404 ==================== */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;