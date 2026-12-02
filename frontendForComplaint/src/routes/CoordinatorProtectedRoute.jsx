import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CoordinatorProtectedRoute({ children }) {
  const { isCoordinatorAuthenticated } = useAuth();
  const location = useLocation();

  if (!isCoordinatorAuthenticated) {
    return <Navigate to="/coordinator/login" state={{ from: location }} replace />;
  }

  return children;
}
