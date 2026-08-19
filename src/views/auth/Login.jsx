import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { GoogleLogin } from "@react-oauth/google";
import BrandIdentity from "../../components/BrandIdentity";
import { Stethoscope, Mail, Lock, ShieldAlert, KeyRound, Activity } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔄 Automatic Log-In Hook
  useEffect(() => {
    if (user) {
      if (user.role === "ROLE_PATIENT") navigate("/patient");
      else if (user.role === "ROLE_DOCTOR") navigate("/doctor");
      else if (user.role === "ROLE_ADMIN") navigate("/admin");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Invalid email or password credentials.");
      const data = await res.json();
      
      // 🌟 PRESERVED: Save the doctor's department to local storage
      if (data.department) {
        localStorage.setItem("department", data.department);
      } else {
        localStorage.removeItem("department");
      }

      // 🌟 ADDED MISSING FEATURE: Save the Full Name for the Dashboard Header
      localStorage.setItem("fullName", data.fullName || "Medical Professional");
      
      login(data.token, data.role, data.email);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");
    try {
      const res = await fetch("http://localhost:8080/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: credentialResponse.credential }),
      });
      if (!res.ok) throw new Error("Google authentication rejected by server.");
      const data = await res.json();
      
      // 🌟 PRESERVED: Save the doctor's department for Google logins
      if (data.department) {
        localStorage.setItem("department", data.department);
      } else {
        localStorage.removeItem("department");
      }

      // 🌟 ADDED MISSING FEATURE: Save the Full Name for the Dashboard Header
      localStorage.setItem("fullName", data.fullName || "Medical Professional");
      
      login(data.token, data.role, data.email);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-slate-50 px-4 font-sans antialiased">
      <div className="max-w-md w-full bg-white shadow-xl shadow-slate-200/50 rounded-3xl p-8 border border-slate-200/60 relative overflow-hidden">
        {/* Subtle accent border at top */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <BrandIdentity size="lg" layout="vertical" />
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-3 flex items-center gap-1.5">
            <Activity className="h-3 w-3 text-emerald-500 animate-pulse" /> Automated Triage Gateway
          </p>
        </div>

        {/* Error Alert Box */}
        {error && (
          <div className="bg-red-50 text-red-600 text-xs p-4 rounded-xl mb-6 font-bold border border-red-200/60 flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <ShieldAlert className="h-4 w-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Standard Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input 
                type="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-medium text-slate-700" 
                placeholder="username@primelife.health"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Secure Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input 
                type="password" 
                required 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-medium text-slate-700" 
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md shadow-blue-600/10 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all text-xs tracking-wider uppercase"
          >
            Authorize Security Credentials
          </button>
        </form>

        {/* Visual Separator */}
        <div className="relative flex py-6 items-center">
          <div className="flex-grow border-t border-slate-100"></div>
          <span className="flex-shrink mx-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            Institutional Federation
          </span>
          <div className="flex-grow border-t border-slate-100"></div>
        </div>

        {/* Google Authentication Portal Element */}
        <div className="flex justify-center transform hover:scale-[1.01] active:scale-100 transition-transform">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("Google Sign-In initialization failed.")}
            useOneTap
            theme="filled_blue"
            shape="pill"
          />
        </div>

        {/* Local Registration Redirect link */}
        <div className="mt-8 text-center text-xs font-semibold text-slate-400 border-t border-slate-100 pt-5">
          New to the clinical network?{" "}
          <Link to="/register" className="text-blue-600 font-bold hover:text-blue-700 hover:underline transition-colors ml-0.5">
            Establish Account
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;