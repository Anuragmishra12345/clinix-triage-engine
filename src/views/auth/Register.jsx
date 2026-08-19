import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BrandIdentity from "../../components/BrandIdentity";
import { User, Mail, Lock, ShieldAlert, FileText, Fingerprint, Calendar, MapPin, Phone, ShieldCheck, Activity } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'ROLE_PATIENT',
    secretKey: '',
    department: '',
    licenseNumber: '',
    age: '',
    gender: '',
    homeAddress: '',
    emergencyContact: '',
    identityCardNumber: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.text();
        throw new Error(data || 'Registration failed. Check your secret keys.');
      }

      const token = await response.text();
      localStorage.setItem('token', token);
      
      if (formData.role === 'ROLE_ADMIN') navigate('/admin');
      else if (formData.role === 'ROLE_DOCTOR') navigate('/doctor');
      else navigate('/patient');

    } catch (err) {
      setError(err.message);
    }
  };

  // Upgraded structural layout design token style sets
  const inputClass = "w-full pl-10 pr-4 py-2.5 mt-1.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm font-medium text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all duration-200";
  const selectClass = "w-full px-4 py-2.5 mt-1.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm font-bold text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all duration-200";
  const labelClass = "text-[10px] font-bold text-slate-500 uppercase tracking-widest block";

  return (
    <div className="flex min-h-[90%] items-center justify-center bg-slate-50 font-sans p-6 antialiased">
      <div className="w-full max-w-xl bg-white p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-200/40 relative overflow-hidden">
        {/* Top accent status border line */}
        <div className={`absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500 ${
          formData.role === 'ROLE_PATIENT' ? 'bg-emerald-500' : 'bg-blue-600'
        }`}></div>

        {/* 🌟 BRAND IDENTITY ADDED HERE: Placed cleanly inside the header column */}
        <div className="flex flex-col items-center mb-6 text-center">
          <BrandIdentity size="lg" layout="vertical" />
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-3 flex items-center gap-1.5">
            <Activity className="h-3 w-3 text-emerald-500 animate-pulse" /> Create Corporate Account
          </p>
          <p className="text-slate-400 text-[11px] font-medium mt-1">Establish secure credential matrix values</p>
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 text-xs p-4 rounded-xl mb-6 font-bold flex items-center gap-2 animate-pulse">
            <ShieldAlert className="h-4 w-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Section: Core Framework Profiles */}
          <div className="grid sm:grid-cols-2 gap-4 bg-slate-50/40 p-4 rounded-2xl border border-slate-100">
            <div className="sm:col-span-2">
              <label className={labelClass}>Legal Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input type="text" name="fullName" placeholder="John Doe" onChange={handleChange} className={inputClass} required />
              </div>
            </div>
            
            <div>
              <label className={labelClass}>System Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input type="email" name="email" placeholder="name@domain.com" onChange={handleChange} className={inputClass} required />
              </div>
            </div>
            
            <div>
              <label className={labelClass}>Access Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input type="password" name="password" placeholder="••••••••" onChange={handleChange} className={inputClass} required />
              </div>
            </div>
          </div>

          {/* Role Choice Controller Dropdown */}
          <div>
            <label className={labelClass}>Account Structural Clearance Role</label>
            <select name="role" value={formData.role} onChange={handleChange} className={selectClass}>
              <option value="ROLE_PATIENT">Patient (Standard Workspace User)</option>
              <option value="ROLE_DOCTOR">Clinical Physician (Medical Practitioner)</option>
              <option value="ROLE_ADMIN">System Infrastructure Administrator</option>
            </select>
          </div>

          {/* 🌟 CONDITION 1: Staff Verification Token */}
          {(formData.role === 'ROLE_DOCTOR' || formData.role === 'ROLE_ADMIN') && (
            <div className="border-l-4 border-blue-600 pl-4 my-4 bg-blue-50/30 rounded-r-2xl py-4 pr-4 border border-y-slate-100 border-r-slate-100 animate-in slide-in-from-top-3 duration-200">
              <label className={labelClass}>Security Verification Token</label>
              <div className="relative">
                <Fingerprint className="absolute left-3.5 top-3.5 h-4 w-4 text-blue-500" />
                <input 
                  type="password" 
                  name="secretKey" 
                  placeholder="Enter core hardware system secret key token string value..." 
                  onChange={handleChange} 
                  className={inputClass}
                  required 
                />
              </div>
            </div>
          )}

          {/* 🌟 CONDITION 2: Specialized Doctor Data Fields */}
          {formData.role === 'ROLE_DOCTOR' && (
            <div className="border-l-4 border-blue-600 pl-4 my-4 bg-blue-50/30 rounded-r-2xl py-4 pr-4 border border-y-slate-100 border-r-slate-100 space-y-4 animate-in slide-in-from-top-3 duration-200">
              <div>
                <label className={labelClass}>Medical License Reference ID</label>
                <div className="relative">
                  <FileText className="absolute left-3.5 top-3.5 h-4 w-4 text-blue-500" />
                  <input type="text" name="licenseNumber" placeholder="MD-REG-000000" onChange={handleChange} className={inputClass} required />
                </div>
              </div>
              
              <div>
                <label className={labelClass}>Assigned Clinical Department Node</label>
                <select name="department" onChange={handleChange} className={selectClass} required>
                  <option value="">-- Select Target Department Operational Queue --</option>
                  <option value="CARDIOLOGY">Cardiology Division (SYS-DEPT-CARD)</option>
                  <option value="PULMONOLOGY">Pulmonology Division (SYS-DEPT-PULM)</option>
                  <option value="NEUROLOGY">Neurology Division (SYS-DEPT-NEUR)</option>
                  <option value="ORTHOPEDICS">Orthopedics Division (SYS-DEPT-ORTH)</option>
                  <option value="DERMATOLOGY">Dermatology Division (SYS-DEPT-DERM)</option>
                  <option value="PEDIATRICS">Pediatrics Triage Channel (SYS-DEPT-PEDI)</option>
                </select>
              </div>
            </div>
          )}

          {/* 🌟 CONDITION 3: Patient Intake Demographics */}
          {formData.role === 'ROLE_PATIENT' && (
            <div className="border-l-4 border-emerald-500 pl-4 my-4 bg-emerald-50/30 rounded-r-2xl py-4 pr-4 border border-y-slate-100 border-r-slate-100 space-y-4 animate-in slide-in-from-top-3 duration-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Age Metric (Years)</label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-600" />
                    <input type="number" name="age" placeholder="Min 0" onChange={handleChange} className={inputClass} required />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Gender Identity String</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-600" />
                    <input type="text" name="gender" placeholder="Male / Female / Other" onChange={handleChange} className={inputClass} required />
                  </div>
                </div>
              </div>
              
              <div>
                <label className={labelClass}>Identity Document Registry Reference (Generic ID)</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-600" />
                  <input type="text" name="identityCardNumber" placeholder="e.g., Passport / Election Registry Reference ID" onChange={handleChange} className={inputClass} required />
                </div>
              </div>
              
              <div>
                <label className={labelClass}>Residential Street Address Text</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-600" />
                  <input type="text" name="homeAddress" placeholder="Full permanent address string parameters..." onChange={handleChange} className={inputClass} required />
                </div>
              </div>
              
              <div>
                <label className={labelClass}>Emergency Primary Contact Information</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-600" />
                  <input type="text" name="emergencyContact" placeholder="Guardian Full Name & Contact Number Axis..." onChange={handleChange} className={inputClass} required />
                </div>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-blue-600/10 hover:shadow-lg active:scale-[0.99] transition-all duration-150 mt-4"
          >
            Complete System Profile Initialization
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;