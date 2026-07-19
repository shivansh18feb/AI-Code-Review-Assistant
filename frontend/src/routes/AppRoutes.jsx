import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login        from "../pages/auth/Login";
import Register     from "../pages/auth/Register";
import ResetPassword from "../pages/auth/ResetPassword";

import Dashboard    from "../pages/dashboard/Dashboard";
import Projects     from "../pages/project/Projects";
import UploadCode   from "../pages/upload/UploadCode";
import Reviews      from "../pages/review/Reviews";
import Profile      from "../pages/profile/Profile";
import AdminDashboard from "../pages/admin/AdminDashboard";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ── Public Routes ─────────────────────────────── */}
        <Route path="/login"          element={<Login />} />
        <Route path="/register"       element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* ── Protected Routes ──────────────────────────── */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/projects"  element={<ProtectedRoute><Projects /></ProtectedRoute>} />
        <Route path="/upload"    element={<ProtectedRoute><UploadCode /></ProtectedRoute>} />
        <Route path="/reviews"   element={<ProtectedRoute><Reviews /></ProtectedRoute>} />
        <Route path="/profile"   element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/admin"     element={<AdminRoute><AdminDashboard /></AdminRoute>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;