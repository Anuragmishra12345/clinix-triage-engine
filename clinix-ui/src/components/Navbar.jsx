import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { LogOut, Activity } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  if (!user) return null;

  return (
    <nav className="bg-blue-600 text-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
        <Activity className="h-6 w-6 animate-pulse" />
        CLINIX <span className="text-xs bg-blue-500 px-2 py-0.5 rounded ml-1 font-normal text-blue-100">ENGINE v1.0</span>
      </div>
      <div className="flex items-center gap-6 text-sm font-medium">
        <div className="text-right">
          <p className="font-semibold text-white">{user.email}</p>
          <p className="text-xs text-blue-200 uppercase font-bold tracking-wider">{user.role?.replace("ROLE_", "")}</p>
        </div>
        <button onClick={logout} className="bg-blue-700 hover:bg-blue-800 transition px-3 py-2 rounded-lg flex items-center gap-2 shadow-inner">
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;