import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import BrandIdentity from "./BrandIdentity";
import { Shield, LayoutDashboard, Stethoscope, Building2, LogOut } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Unified production Tailwind classes for active route styling tracking
  const activeStyle = "flex items-center gap-1.5 py-2 px-1 text-blue-600 font-bold border-b-2 border-blue-600 text-sm";
  const inactiveStyle = "flex items-center gap-1.5 py-2 px-1 text-slate-500 hover:text-slate-800 font-semibold text-sm transition-colors";

  const handleLogoutClick = () => {
    logout();
    navigate("/");
  };

  const handleDashboardRedirect = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    // Secure dynamic role allocation routing parameters
    if (user.role === "ROLE_ADMIN") navigate("/admin");
    else if (user.role === "ROLE_DOCTOR") navigate("/doctor");
    else navigate("/patient");
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-8">
            
           <div onClick={() => navigate("/")}>
              <BrandIdentity size="md" layout="horizontal" />
            </div>

            {/* Public Route Anchors */}
            <div className="hidden md:flex items-center gap-6">
              <NavLink 
                to="/facilities" 
                className={({ isActive }) => isActive ? activeStyle : inactiveStyle}
              >
                <Building2 className="h-4 w-4" /> Facilities
              </NavLink>
              <NavLink 
                to="/departments" 
                className={({ isActive }) => isActive ? activeStyle : inactiveStyle}
              >
                <Stethoscope className="h-4 w-4" /> Specialties
              </NavLink>
            </div>
          </div>

          {/* User Operations Session Node Controller */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleDashboardRedirect}
                  className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-4 py-2 rounded-xl text-xs border border-blue-200/50 transition-all"
                >
                  <LayoutDashboard className="h-4 w-4" /> Operations Dashboard
                </button>
                <button
                  onClick={handleLogoutClick}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors rounded-xl hover:bg-slate-50"
                  title="Terminate Session"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/login")}
                  className="text-slate-600 hover:text-slate-900 font-bold text-xs px-3 py-2 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-md shadow-blue-600/10 transition-all"
                >
                  Register
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;