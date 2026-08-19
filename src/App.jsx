import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./views/HomePage";
import FacilitiesPage from "./views/FacilitiesPage";
import DepartmentsPage from "./views/DepartmentsPage";
import Login from "./views/auth/Login";
import Register from "./views/auth/Register";
import PatientDashboard from "./views/Dashboard/PatientDashboard";
import DoctorDashboard from "./views/Dashboard/DoctorDashboard";
import AdminDashboard from "./views/Dashboard/AdminDashboard";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public Context Layer Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Secured Context Dashboard Gateways */}
          <Route 
            path="/patient" 
            element={
              <ProtectedRoute allowedRoles={["ROLE_PATIENT"]}>
                <PatientDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/doctor" 
            element={
              <ProtectedRoute allowedRoles={["ROLE_DOCTOR"]}>
                <DoctorDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />

          {/* System Safety Fallback Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;