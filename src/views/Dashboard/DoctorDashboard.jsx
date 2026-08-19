import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { 
  Stethoscope, ClipboardList, Activity, ArrowRight, 
  FileText, XCircle, User, AlertCircle 
} from "lucide-react";

const DoctorDashboard = () => {
  const { user } = useContext(AuthContext);
  
  const [openQueue, setOpenQueue] = useState([]);
  const [myCases, setMyCases] = useState([]);
  
  const [completingCaseId, setCompletingCaseId] = useState(null);
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [prescription, setPrescription] = useState("");
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🌟 Fetch the dynamic details we just saved in Login.jsx
  const department = localStorage.getItem("department") || "UNASSIGNED";
  const doctorName = localStorage.getItem("fullName") || "Medical Specialist";

  const fetchDashboards = async () => {
    try {
      if (department !== "UNASSIGNED") {
        const queueRes = await fetch(`http://localhost:8080/api/cases/queue/${department}`, {
          headers: { "Authorization": `Bearer ${user.token}` }
        });
        if (queueRes.ok) setOpenQueue(await queueRes.json());
      }

      const myCasesRes = await fetch("http://localhost:8080/api/cases/my-queue", {
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (myCasesRes.ok) setMyCases(await myCasesRes.json());
    } catch (e) {
      console.error("Failed to sync doctor dashboard:", e);
    }
  };

  useEffect(() => {
    fetchDashboards();
    const interval = setInterval(fetchDashboards, 10000);
    return () => clearInterval(interval);
  }, [department, user.token]);

  // Actions remain untouched to preserve your backend logic
  // Add a new state variable to track if an action is currently processing
const [isProcessing, setIsProcessing] = useState(false);

const handleAssignToMe = async (caseId) => {
  if (isProcessing) return; // Prevent double-clicks
  setIsProcessing(true);
  setError(""); 
  setSuccess("");
  
  try {
    const res = await fetch(`http://localhost:8080/api/cases/${caseId}/assign`, {
      method: "POST",
      headers: { "Authorization": `Bearer ${user.token}` }
    });
    
    if (!res.ok) throw new Error("This case has already been taken by another doctor.");
    
    setSuccess(`Case #${caseId} successfully assigned to your workspace.`);
    fetchDashboards(); 
  } catch (err) { 
    setError(err.message); 
  } finally {
    setIsProcessing(false); // Unlock the button
  }
};

  const handleStartExam = async (caseId) => {
    setError(""); setSuccess("");
    try {
      const res = await fetch(`http://localhost:8080/api/cases/${caseId}/start-exam`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error("Failed to start examination.");
      fetchDashboards();
    } catch (err) { setError(err.message); }
  };

  const handleDefer = async (caseId) => {
    setError(""); setSuccess("");
    try {
      const res = await fetch(`http://localhost:8080/api/cases/${caseId}/defer`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error("Failed to defer case.");
      setSuccess(`Case #${caseId} has been deferred.`);
      fetchDashboards();
    } catch (err) { setError(err.message); }
  };

  const handleCompleteCase = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      const res = await fetch(`http://localhost:8080/api/cases/${completingCaseId}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${user.token}` },
        body: JSON.stringify({ clinicalNotes, prescription })
      });
      if (!res.ok) throw new Error("Failed to finalize case data.");
      
      setSuccess(`Case #${completingCaseId} finalized successfully.`);
      setCompletingCaseId(null); setClinicalNotes(""); setPrescription("");
      fetchDashboards(); 
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-2 gap-8 bg-slate-50 min-h-screen">
      
      {/* 🌟 UPGRADED HEADER */}
      <div className="col-span-full">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border-2 border-blue-200">
              <User className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                Dr. {doctorName}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex items-center gap-1 text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">
                  <Stethoscope className="h-3 w-3" /> {department} SPECIALIST
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span> Active Session
                </span>
              </div>
            </div>
          </div>
        </div>
        {error && <div className="mt-4 bg-red-50 text-red-600 text-sm p-4 rounded-xl font-semibold border border-red-200 flex items-center gap-2"><AlertCircle className="h-4 w-4"/> {error}</div>}
        {success && <div className="mt-4 bg-emerald-50 text-emerald-600 text-sm p-4 rounded-xl font-semibold border border-emerald-200">{success}</div>}
      </div>

      {/* LEFT COLUMN: OPEN DEPARTMENT QUEUE */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[750px]">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-blue-500" /> Triage Queue
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">New intakes awaiting specialist assignment.</p>
          </div>
          <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">{openQueue.length} Waiting</span>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-4 bg-slate-50/50">
          {openQueue.length === 0 ? (
            <p className="text-center text-slate-400 text-sm font-medium py-10">No pending cases in the {department} queue.</p>
          ) : (
            openQueue.map(c => {
              // Safely map patient data
              const pName = c.fullName || c.patient?.user?.fullName || "Unknown Patient";
              const pAge = c.age || c.patient?.age || "--";
              const pGender = c.gender || c.patient?.gender || "Not Specified";

              return (
                <div key={c.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-slate-100 px-2.5 py-1 rounded-md text-slate-600">#{c.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider ${c.severityScore > 50 ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                        Severity: {c.severityScore}/100
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">{c.status}</span>
                  </div>
                  
                  <div className="mb-4">
                    <h3 className="text-base font-bold text-slate-800 mb-1">{pName}</h3>
                    <p className="text-xs font-medium text-slate-500 mb-3">Age: {pAge} • Gender: {pGender}</p>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Chief Complaint</p>
                      <p className="text-sm text-slate-600 italic">"{c.primarySymptom}"</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleAssignToMe(c.id)}
                    className="w-full py-2.5 bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    Accept Case <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: MY ACTIVE WORKSPACE */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[750px]">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-500" /> Active Caseload
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Patients currently under your care.</p>
          </div>
          <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full border border-emerald-100">{myCases.length} Active</span>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-4 bg-slate-50/50">
          {myCases.length === 0 ? (
            <p className="text-center text-slate-400 text-sm font-medium py-10">You have no active patients in your workspace.</p>
          ) : (
            myCases.map(c => {
              const pName = c.fullName || c.patient?.user?.fullName || "Unknown Patient";
              const pAge = c.age || c.patient?.age || "--";

              return (
                <div key={c.id} className="bg-white p-5 rounded-xl shadow-sm border-2 border-blue-100 relative transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <span className="font-mono text-xs font-bold bg-slate-100 px-2.5 py-1 rounded-md text-slate-600">#{c.id}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${c.status === 'IN_PROGRESS' ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700'}`}>
                      {c.status.replace("_", " ")}
                    </span>
                  </div>
                  
                  <div className="mb-4 pb-4 border-b border-slate-100">
                    <h3 className="text-base font-bold text-slate-800 mb-1">{pName} <span className="text-xs font-medium text-slate-500 font-normal">(Age: {pAge})</span></h3>
                    <p className="text-xs font-medium text-slate-500">Contact: {c.mobileNumber}</p>
                    <p className="text-sm text-slate-600 italic bg-slate-50 p-3 rounded-lg border border-slate-100 mt-3">"{c.primarySymptom}"</p>
                  </div>

                  {c.status === 'ASSIGNED' && (
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={() => handleStartExam(c.id)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg text-sm transition shadow-sm">
                        Start Review
                      </button>
                      <button onClick={() => handleDefer(c.id)} className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-2.5 rounded-lg text-sm transition">
                        Defer to Waitlist
                      </button>
                    </div>
                  )}

                  {c.status === 'IN_PROGRESS' && completingCaseId !== c.id && (
                    <button onClick={() => setCompletingCaseId(c.id)} className="w-full bg-emerald-600 hover:bg-emerald-700 shadow-sm text-white font-bold py-3 rounded-lg text-sm transition flex items-center justify-center gap-2">
                      <FileText className="h-4 w-4" /> Finalize Diagnostics & Prescribe
                    </button>
                  )}

                  {completingCaseId === c.id && (
                    <form onSubmit={handleCompleteCase} className="mt-2 bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 animate-in fade-in slide-in-from-top-2">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-bold text-emerald-800">Finalize Case Record</h4>
                        <button type="button" onClick={() => setCompletingCaseId(null)}><XCircle className="h-5 w-5 text-emerald-600 hover:text-emerald-800 transition-colors" /></button>
                      </div>
                      <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-1">Clinical Notes</label>
                      <textarea 
                        required placeholder="Enter detailed clinical findings..." 
                        className="w-full p-3 text-sm border border-emerald-200 rounded-lg mb-3 outline-none focus:ring-2 focus:ring-emerald-500" rows="2"
                        value={clinicalNotes} onChange={(e) => setClinicalNotes(e.target.value)}
                      />
                      <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-1">Prescription Details</label>
                      <textarea 
                        required placeholder="Medications, dosage, and follow-up advice..." 
                        className="w-full p-3 text-sm border border-emerald-200 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-emerald-500 font-mono" rows="2"
                        value={prescription} onChange={(e) => setPrescription(e.target.value)}
                      />
                      <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 shadow-sm text-white font-bold py-3 rounded-lg text-sm transition">
                        Submit & Close Case
                      </button>
                    </form>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
      
    </div>
  );
};

export default DoctorDashboard;