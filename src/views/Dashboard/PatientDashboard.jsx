import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { 
  Clock, Activity, Download, History, User, 
  Phone, ShieldCheck, FilePlus, AlertCircle, CheckCircle2 
} from "lucide-react";

const PatientDashboard = () => {
  const { user } = useContext(AuthContext);
  
  // Storage for active cases and past history
  const [activeCases, setActiveCases] = useState([]);
  const [pastCases, setPastCases] = useState([]);
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const patientName = localStorage.getItem("fullName") || "Patient";

  const [formData, setFormData] = useState({
    fullName: "", age: "", gender: "Male", dob: "", language: "English",
    mobileNumber: "", homeAddress: "", emergencyContact: "",
    primarySymptom: "", targetDepartment: "CARDIOLOGY",
    govIdType: "Aadhaar Card", govIdNumber: ""
  });

  const fetchDashboardData = async () => {
    try {
      const activeRes = await fetch("http://localhost:8080/api/cases/patient/active-pipeline", {
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (activeRes.ok) setActiveCases(await activeRes.json());

      const historyRes = await fetch("http://localhost:8080/api/cases/patient/history", {
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (historyRes.ok) setPastCases(await historyRes.json());
      
    } catch (e) { 
      console.error("Dashboard syncing error.", e); 
    }
  };

  useEffect(() => { fetchDashboardData(); }, [user.token]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const downloadReport = async (c) => {
  try {
    // 1. Fetch the PDF as a blob
    const response = await fetch(`http://localhost:8080/api/cases/${c.id}/download-report`, {
      method: "GET",
      headers: { 
        "Authorization": `Bearer ${user.token}` 
      }
    });

    if (!response.ok) throw new Error("Failed to download report");

    // 2. Create a blob from the response
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    
    // 3. Create a temporary link to trigger the download
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `PrimeLife_Report_${c.id}.pdf`);
    document.body.appendChild(link);
    link.click();
    
    // 4. Cleanup
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
    
  } catch (err) {
    console.error("PDF Download error:", err);
    alert("Could not download report. Please try again.");
  }
};
  const handleFileCase = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await fetch("http://localhost:8080/api/cases/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user.token}`
        },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) throw new Error("Failed to lodge clinical entry file.");
      const newSavedCase = await res.json();
      
      setSuccess("Your medical consultation request has been successfully registered!");
      
      // Push new case directly into the Active Pipeline so it renders immediately
      setActiveCases(prevActive => [newSavedCase, ...prevActive]);
      
      setFormData(prev => ({ ...prev, primarySymptom: "", govIdNumber: "" }));
    } catch (err) { 
      setError(err.message); 
    }
  };

  const getStatusStep = (status) => {
    switch (status) {
      case "TRIAGED": return 1;
      case "ASSIGNED": return 2;
      case "IN_PROGRESS": return 3;
      case "COMPLETED": return 4;
      default: return 1;
    }
  };

  // Reusable input styling for a clean, consistent look
  const inputClass = "w-full p-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium";
  const labelClass = "block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-12 gap-8 bg-slate-50 min-h-screen">
      
      {/* 🌟 UPGRADED PATIENT HEADER */}
      <div className="col-span-full">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border-2 border-blue-200">
              <User className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                Welcome, {patientName}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                  Patient Portal & Active Triage Integration
                </span>
              </div>
            </div>
          </div>
        </div>
        {error && <div className="mt-4 bg-red-50 text-red-600 text-sm p-4 rounded-xl font-semibold border border-red-200 flex items-center gap-2"><AlertCircle className="h-4 w-4"/> {error}</div>}
        {success && <div className="mt-4 bg-emerald-50 text-emerald-600 text-sm p-4 rounded-xl font-semibold border border-emerald-200 flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> {success}</div>}
      </div>

      {/* LEFT COLUMN: ADVANCED INTAKE ENTRY */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full">
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2 mb-1">
            <FilePlus className="h-5 w-5 text-blue-600" /> Fast-Track Intake
          </h2>
          <p className="text-xs text-slate-500 font-medium mb-6 pb-4 border-b border-slate-100">Directly route your medical file to a specialized department.</p>
          
          <form onSubmit={handleFileCase} className="space-y-6 text-sm">
            {/* Group 1: Identity */}
            <div>
              <div className="flex items-center gap-2 text-slate-700 font-bold tracking-wide uppercase text-xs mb-3">
                <User className="h-4 w-4 text-blue-500" /> Patient Identity
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className={labelClass}>Full Name</label>
                  <input type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange} className={inputClass} placeholder="Patient's legal name"/>
                </div>
                <div>
                  <label className={labelClass}>Age</label>
                  <input type="number" name="age" required value={formData.age} onChange={handleInputChange} className={inputClass} placeholder="Years"/>
                </div>
                <div>
                  <label className={labelClass}>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleInputChange} className={inputClass}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <input type="date" name="dob" required value={formData.dob} onChange={handleInputChange} className={inputClass}/>
                </div>
                <div>
                  <label className={labelClass}>Primary Language</label>
                  <input type="text" name="language" required value={formData.language} onChange={handleInputChange} className={inputClass} placeholder="e.g. English"/>
                </div>
              </div>
            </div>

            {/* Group 2: Contact */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-slate-700 font-bold tracking-wide uppercase text-xs mb-3">
                <Phone className="h-4 w-4 text-indigo-500" /> Contact Information
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Mobile Number</label>
                  <input type="tel" name="mobileNumber" required value={formData.mobileNumber} onChange={handleInputChange} className={inputClass} placeholder="+1 234 567 8900"/>
                </div>
                <div>
                  <label className={labelClass}>Emergency Contact</label>
                  <input type="text" name="emergencyContact" required value={formData.emergencyContact} onChange={handleInputChange} className={inputClass} placeholder="Name & Phone"/>
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Home Address</label>
                  <input type="text" name="homeAddress" required value={formData.homeAddress} onChange={handleInputChange} className={inputClass} placeholder="Full residential address"/>
                </div>
              </div>
            </div>

            {/* Group 3: Clinical & Gov Verification */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-slate-700 font-bold tracking-wide uppercase text-xs mb-3">
                <ShieldCheck className="h-4 w-4 text-emerald-500" /> Clinical & Verification
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Target Division</label>
                  <select name="targetDepartment" value={formData.targetDepartment} onChange={handleInputChange} className={inputClass}>
                    <option value="CARDIOLOGY">Cardiology Unit</option>
                    <option value="NEUROLOGY">Neurology Unit</option>
                    <option value="PULMONOLOGY">Pulmonology Unit</option>
                    <option value="ORTHOPEDICS">Orthopedics Unit</option>
                    <option value="DERMATOLOGY">Dermatology Unit</option>
                    <option value="PEDIATRICS">Pediatrics Triage</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>ID Verification Type</label>
                  <select name="govIdType" value={formData.govIdType} onChange={handleInputChange} className={inputClass}>
                    <option>Aadhaar Card</option>
                    <option>ESI Card</option>
                    <option>Ayushman Bharat ID</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Document Registry Number</label>
                  <input type="text" name="govIdNumber" required value={formData.govIdNumber} onChange={handleInputChange} className={`${inputClass} font-mono`} placeholder="Enter identification string value..."/>
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Chief Complaints Description</label>
                  <textarea name="primarySymptom" rows="3" required value={formData.primarySymptom} onChange={handleInputChange} className={inputClass} placeholder="Provide clear descriptions of current distress metrics..."/>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all text-sm tracking-wide mt-4">
              File Case Entry For Immediate Triage
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT COLUMN: REFRESH-PROOF PIPELINE AND HISTORY LOGS */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Dynamic Pipeline Progression Track */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-blue-500" /> Active Pipeline Tracker
          </h2>
          
          {activeCases.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-10 font-medium bg-slate-50/50 rounded-xl border border-dashed border-slate-200">No open consult pipelines currently traversing the engine framework.</p>
          ) : (
            <div className="space-y-5 max-h-[500px] overflow-y-auto pr-2">
              {activeCases.map(activeCase => {
                const currentStep = getStatusStep(activeCase.status);
                return (
                  <div key={activeCase.id} className="bg-slate-50/50 p-5 rounded-xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-200/60">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold bg-white border border-slate-200 px-2 py-1 rounded-md text-slate-600 shadow-sm">
                          #{activeCase.id}
                        </span>
                        <span className="text-sm font-bold text-slate-700">{activeCase.targetDepartment} Unit</span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 bg-white border border-slate-200 px-2 py-1 rounded-md mt-1">
                        Verified: {activeCase.maskedGovIdNumber || "Processing ID"}
                      </div>
                      <span className="font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider shadow-sm border border-blue-200/50">{activeCase.status}</span>
                    </div>

                    {/* Step Progress Line */}
                    <div className="flex items-center justify-between relative px-2 pt-2 pb-1">
                      <div className="absolute top-5 left-0 right-0 h-1 bg-slate-200 -z-0">
                        <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${((currentStep - 1) / 3) * 100}%` }}></div>
                      </div>
                      {[
                        { step: 1, label: "Registered Intake" },
                        { step: 2, label: "Doctor Appointed" },
                        { step: 3, label: "In Active Review" },
                        { step: 4, label: "Report Generated" }
                      ].map((s) => (
                        <div key={s.step} className="flex flex-col items-center z-10 text-center">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all border shadow-sm ${currentStep >= s.step ? "bg-blue-600 text-white border-blue-700 shadow-blue-600/30" : "bg-white text-slate-400 border-slate-200"}`}>
                            {s.step}
                          </div>
                          <span className={`text-[10px] font-bold mt-2 max-w-[75px] leading-tight ${currentStep >= s.step ? "text-blue-700" : "text-slate-400"}`}>{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Persistent Consultation History Register */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
            <History className="h-5 w-5 text-slate-600" /> Patient Medical Archives
          </h2>
          
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {pastCases.length === 0 ? (
              <p className="text-center py-8 text-slate-400 font-medium text-sm">No historical medical consult records tracked under this account.</p>
            ) : (
              pastCases.map((c) => (
                <div key={c.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50 hover:bg-white hover:border-slate-200 hover:shadow-sm transition-all text-xs flex justify-between items-center gap-4 group">
                <div className="space-y-1.5 overflow-hidden">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono bg-white border border-slate-200 px-1.5 py-0.5 rounded-md font-bold text-slate-600 text-[10px]">
                      #CASE-{c.id}
                    </span>
                    
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500 font-medium">
                      {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : "N/A"}
                    </span>
                    
                    <span className="text-slate-300">•</span>
                    <span className="font-bold text-slate-700 uppercase tracking-wide">
                      {c.targetDepartment} Unit
                    </span>

                    <span className="text-slate-300">•</span>
                    <span className="font-mono text-slate-500 bg-white px-1.5 py-0.5 border border-slate-200 rounded text-[10px]">
                      {c.govIdType}: {c.maskedGovIdNumber || "XXXX-XXXX"}
                    </span>
                  </div>
                  
                  <p className="text-slate-600 font-medium italic truncate max-w-sm">"{c.primarySymptom}"</p>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <span className="uppercase px-2 py-0.5 rounded-md font-bold tracking-wider text-[9px] bg-emerald-100 text-emerald-800 border border-emerald-200/50">
                      {c.status}
                    </span>
                  </div>
                </div>
                
                <button 
                  onClick={() => downloadReport(c)} 
                  className="bg-white hover:bg-slate-50 text-slate-700 font-bold p-2.5 rounded-lg border border-slate-200 shadow-sm transition flex items-center gap-1.5 shrink-0 text-[11px] group-hover:border-blue-200 group-hover:text-blue-700"
                >
                  <Download className="h-4 w-4 text-blue-500" /> Report
                </button>
              </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default PatientDashboard;