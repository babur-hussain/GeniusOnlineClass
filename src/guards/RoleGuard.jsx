import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

export const RoleGuard = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return null; // Let ProtectedRoute handle loading state

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const hasRole = user?.role && allowedRoles.includes(user.role);

  if (!hasRole) {
    toast.error("Unauthorized: You do not have permission to access this page.", { id: 'role-guard-toast' });
    
    // Redirect based on role fallback
    if (user.role === 'admin' || user.role === 'super_admin') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'student') return <Navigate to="/student/dashboard" replace />;
    if (user.role === 'parent') return <Navigate to="/parent/dashboard" replace />;
    
    return <Navigate to="/" replace />;
  }

  return children;
};
