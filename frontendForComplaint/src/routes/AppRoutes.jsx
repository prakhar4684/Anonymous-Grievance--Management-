import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/Home';
import SubmitComplaint from '../pages/SubmitComplaint';
import ComplaintSuccess from '../pages/ComplaintSuccess';

// Institute Pages & Protection
import InstituteLogin from '../pages/InstituteLogin';
import InstituteRegister from '../pages/InstituteRegister';
import InstituteDashboard from '../pages/InstituteDashboard';
import InstituteProtectedRoute from './InstituteProtectedRoute';

// Coordinator Pages & Protection
import CoordinatorLogin from '../pages/CoordinatorLogin';
import CoordinatorActivate from '../pages/CoordinatorActivate';
import CoordinatorDashboard from '../pages/CoordinatorDashboard';
import CoordinatorProtectedRoute from './CoordinatorProtectedRoute';

// Admin Legacy Pages & Protection
import AdminLogin from '../pages/AdminLogin';
import AdminRegister from '../pages/AdminRegister';
import AdminDashboard from '../pages/AdminDashboard';
import AdminProtectedRoute from './AdminProtectedRoute';

import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Landing & Anonymous Submission */}
      <Route path="/" element={<Home />} />
      <Route path="/submit" element={<SubmitComplaint />} />
      <Route path="/complaint/success" element={<ComplaintSuccess />} />
      
      {/* Public Platform Dashboard deprecated/redirected to prevent cross-institute exposure */}
      <Route path="/dashboard" element={<Navigate to="/" replace />} />

      {/* Institute Portal Routes */}
      <Route path="/institute" element={<Navigate to="/institute/dashboard" replace />} />
      <Route path="/institute/login" element={<InstituteLogin />} />
      <Route path="/institute/register" element={<InstituteRegister />} />
      <Route
        path="/institute/dashboard"
        element={
          <InstituteProtectedRoute>
            <InstituteDashboard />
          </InstituteProtectedRoute>
        }
      />

      {/* Coordinator Portal Routes */}
      <Route path="/coordinator" element={<Navigate to="/coordinator/dashboard" replace />} />
      <Route path="/coordinator/login" element={<CoordinatorLogin />} />
      <Route path="/coordinator/activate" element={<CoordinatorActivate />} />
      <Route
        path="/coordinator/dashboard"
        element={
          <CoordinatorProtectedRoute>
            <CoordinatorDashboard />
          </CoordinatorProtectedRoute>
        }
      />

      {/* Admin Legacy Portal */}
      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/register" element={<AdminRegister />} />
      <Route
        path="/admin/dashboard"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
