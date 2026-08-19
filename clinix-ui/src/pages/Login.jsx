import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { GoogleLogin } from "@react-oauth/google";
import { Stethoscope } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔄 Automatic Log-In Hook: Bypasses form if valid session token exists
  useEffect(() => {
    if (user) {
      if (user.role === "ROLE_PATIENT") navigate("/patient");
      else if (user.role === "ROLE_DOCTOR") navigate("/doctor");
      else if (user.role === "ROLE_ADMIN") navigate("/admin");
    }
  }, [user, navigate]);

  // Standard Form Submission Handler (Local Database Authentication)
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
      
      login(data.token, data.role, data.email);
    } catch (err) {
      setError(err.message);
    }
  };

  // Google Authentication Handler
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
      
      login(data.token, data.role, data.email);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 border border-slate-200">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full mb-2">
            <Stethoscope className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome to Clinix</h2>
          <p className="text-slate-500 text-sm">Automated Workflow & Triage Engine</p>
        </div>

        {/* Error Alert Box */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4 font-medium border border-red-200">
            {error}
          </div>
        )}

        {/* Standard Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <input 
              type="email" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm" 
              placeholder="username@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm" 
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl shadow-md transition text-sm tracking-wide"
          >
            Sign In
          </button>
        </form>

        {/* Visual Separator */}
        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink mx-4 text-slate-400 text-xs font-bold uppercase tracking-wide">
            Or login with
          </span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        {/* Google Authentication Portal Element */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("Google Sign-In initialization failed.")}
            useOneTap
            theme="filled_blue"
            shape="circle"
          />
        </div>

        {/* Local Registration Redirect link */}
        <div className="mt-6 text-center text-sm text-slate-600">
          New to the system?{" "}
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">
            Create an account
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;