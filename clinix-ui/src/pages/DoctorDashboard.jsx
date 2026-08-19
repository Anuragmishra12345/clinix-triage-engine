import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ClipboardList, UserCheck, ArrowRight, CheckCircle2 } from "lucide-react";

const DoctorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [department, setDepartment] = useState("CARDIOLOGY");
  const [cases, setCases] = useState([]);
  const [message, setMessage] = useState("");

  const fetchQueue = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/cases/queue/${department}`, {
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCases(data);
      }
    } catch (e) { console.error("Queue syncing failed.", e); }
  };

  useEffect(() => { fetchQueue(); }, [department]);

  const executeStateTransition = async (caseId, endpoint) => {
    setMessage("");
    try {
      const res = await fetch(`http://localhost:8080/api/cases/${caseId}/${endpoint}`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error("State transition execution rejected by concurrency manager.");
      setMessage(`Case ID #${caseId} successfully updated via dynamic pipeline state!`);
      fetchQueue();
    } catch (err) { setMessage(err.message); }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">Clinical Triage Monitoring Engine</h1>
          <p className="text-slate-500 text-sm">Real-time prioritized diagnostic waitlines</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Viewing Division:</label>
          <select value={department} onChange={(e) => setDepartment(e.target.value)} className="px-4 py-2 border rounded-xl bg-white text-sm font-semibold text-slate-700 outline-none shadow-sm">
            <option value="CARDIOLOGY">CARDIOLOGY UNIT</option>
            <option value="NEUROLOGY">NEUROLOGY UNIT</option>
            <option value="PULMONOLOGY">PULMONOLOGY UNIT</option>
          </select>
        </div>
      </div>

      {message && <div className="bg-blue-50 text-blue-700 border border-blue-200 p-3 rounded-xl mb-6 text-sm font-medium">{message}</div>}

      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-slate-200">
        <div className="bg-slate-50 border-b px-6 py-3 flex items-center gap-2 font-bold text-slate-700 text-sm tracking-wide">
          <ClipboardList className="h-4 w-4" /> ACTIVE TARGET TRIAGE QUEUE LISTING
        </div>
        <div className="divide-y divide-slate-100">
          {cases.length === 0 ? (
            <p className="text-center p-8 text-slate-400 font-medium text-sm">No active matching medical cases in current division matrix waiting list.</p>
          ) : (
            cases.map((c) => (
              <div key={c.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 transition">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="font-mono bg-slate-100 text-slate-800 font-bold text-xs px-2 py-0.5 rounded">ID: #{c.id}</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold text-xs uppercase tracking-wide ${c.severityScore >= 80 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>Priority Metric: {c.severityScore}</span>
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded font-bold text-xs uppercase">{c.status}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">{c.primarySymptom}</p>
                  <p className="text-xs text-slate-400 font-medium">Patient Email: <span className="text-slate-600">{c.patientId}</span> {c.assignedDoctorId && `| Managing Doctor: ${c.assignedDoctorId}`}</p>
                </div>
                
                <div className="flex flex-wrap gap-2 items-center">
                  {c.status === "TRIAGED" && (
                    <button onClick={() => executeStateTransition(c.id, "assign")} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 shadow-sm transition"><UserCheck className="h-3.5 w-3.5"/> Lock File Access</button>
                  )}
                  {c.status === "ASSIGNED" && (
                    <button onClick={() => executeStateTransition(c.id, "start-exam")} className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 shadow-sm transition"><ArrowRight className="h-3.5 w-3.5"/> Start Examination</button>
                  )}
                  {c.status === "IN_PROGRESS" && (
                    <button onClick={() => executeStateTransition(c.id, "complete")} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 shadow-sm transition"><CheckCircle2 className="h-3.5 w-3.5"/> Close Case File</button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;