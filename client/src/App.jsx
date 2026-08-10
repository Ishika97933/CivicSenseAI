import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ComplaintForm from "./pages/ComplaintForm";
import MyComplaints from "./pages/MyComplaints";
import Profile from "./pages/Profile";
import CitizenDashboard from "./pages/CitizenDashboard";
import OfficerDashboard from "./pages/OfficerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

import ChangePassword from "./pages/ChangePassword";
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  return (
    <>
      {/* Scroll Page To Top */}
      <ScrollToTop />

      <Routes>

        {/* ============================= */}
        {/* Navbar + Footer Layout */}
        {/* ============================= */}

        <Route element={<MainLayout />}>

          {/* Home */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* Citizen Complaint */}
          <Route
            path="/complaint"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <ComplaintForm />
              </ProtectedRoute>
            }
          />

          {/* My Complaints */}
          <Route
            path="/my-complaints"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <MyComplaints />
              </ProtectedRoute>
            }
          />

          {/* Profile */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute
                allowedRoles={["citizen", "officer", "admin"]}
              >
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Change Password */}
          <Route
            path="/change-password"
            element={
              <ProtectedRoute
                allowedRoles={["citizen", "officer", "admin"]}
              >
                <ChangePassword />
              </ProtectedRoute>
            }
          />

          {/* Citizen Dashboard */}
          <Route
            path="/citizen"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <CitizenDashboard />
              </ProtectedRoute>
            }
          />

          {/* Officer Dashboard */}
          <Route
            path="/officer"
            element={
              <ProtectedRoute allowedRoles={["officer"]}>
                <OfficerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

        </Route>

        {/* ============================= */}
        {/* Pages Without Navbar + Footer */}
        {/* ============================= */}

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Forgot Password */}
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* ============================= */}
        {/* 404 Page */}
        {/* ============================= */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </>
  );
}

export default App;