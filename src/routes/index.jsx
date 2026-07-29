import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from '../guards/ProtectedRoute';
import { RoleGuard } from '../guards/RoleGuard';
import { PublicLayout } from '../components/layout/PublicLayout';

// Global Loaders
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-12 h-12 border-4 border-secondary/20 border-t-primary rounded-full animate-spin" />
  </div>
);

const Home = lazy(() => import('../pages/Home').then(module => ({ default: module.Home })));
const AnswerPage = lazy(() => import('../pages/AnswerPage').then(module => ({ default: module.AnswerPage })));

// --- Auth Routes (Lazy Loaded) ---
const Login = lazy(() => import('../pages/Auth/Login').then(module => ({ default: module.Login })));
const Register = lazy(() => import('../pages/Auth/Register').then(module => ({ default: module.Register })));
const ForgotPassword = lazy(() => import('../pages/Auth/ForgotPassword').then(module => ({ default: module.ForgotPassword })));
const ResetPassword = lazy(() => import('../pages/Auth/ResetPassword').then(module => ({ default: module.ResetPassword })));

// --- Admin ERP Routes (Lazy Loaded) ---
const AdminLayout = lazy(() => import('../components/admin/AdminLayout').then(module => ({ default: module.AdminLayout })));
const Dashboard = lazy(() => import('../pages/admin/Dashboard').then(module => ({ default: module.Dashboard })));
const Students = lazy(() => import('../pages/admin/Students').then(module => ({ default: module.Students })));
const Settings = lazy(() => import('../pages/admin/Settings').then(module => ({ default: module.AdminSettings })));

export const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes with Navbar */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/ask" element={<AnswerPage />} />
        </Route>

        {/* Public Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Secure Admin Routes */}
        <Route 
          path="/admin" 
          element={
            <RoleGuard allowedRoles={['admin', 'super_admin']}>
              <AdminLayout />
            </RoleGuard>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Fallback 404 Route */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
          </div>
        } />
      </Routes>
    </Suspense>
  );
};
