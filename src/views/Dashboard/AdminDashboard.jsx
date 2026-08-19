import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { 
  ShieldAlert, Database, Search, Eye, 
  X, FileText, User, Activity, Calendar, MapPin
} from "lucide-react";

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [allCases, setAllCases] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [activeTab, setActiveTab] = useState("audit");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);

  // Synchronized audit logs engine endpoint
  const fetchAuditLogs = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/admin/audit-logs", {
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAuditLogs(data.sort((a, b) => b.id - a.id));
      }
    } catch (err) {
      console.error("Failed to sync audit logs.", err);
    }
  };

  // Fetch Global Cases via the restructured endpoint
  const fetchAllCases = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/admin/cases/all", {
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAllCases(data.sort((a, b) => b.id - a.id));
      }
    } catch (e) { 
      console.error("Global case fetch failure", e); 
    }
  };

  useEffect(() => {
    if (user?.token) {
      fetchAuditLogs();
      fetchAllCases();
    }
  }, [user]);

  const filteredCases = allCases.filter(c => 
    c.id.toString().includes(searchQuery) ||
    c.targetDepartment?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.fullName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-slate-50 min-h-screen">
      
      {/* Dynamic Header UI */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-800 flex items-center gap-3">
            <ShieldAlert className="h-8 w-8 text-indigo-600" /> System Command Center
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">Global oversight of clinical operations and security audits.</p>
        </div>
        <div className="flex gap-2 bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button 
            onClick={() => setActiveTab("audit")}
            className={`px-4 py-2 text-sm font-bold rounded-md transition-all ${activeTab === "audit" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Security Audit Logs
          </button>
          <button 
            onClick={() => setActiveTab("cases")}
            className={`px-4 py-2 text-sm font-bold rounded-md transition-all ${activeTab === "cases" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Global Case Directory
          </button>
        </div>
      </div>

      {/* RENDER TAB 1: IMMUTABLE ACCESS LEDGER */}
      {activeTab === "audit" && (
        <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-slate-200">
          <div className="p-5 border-b border-slate-200 bg-slate-50/50 flex items-center gap-2">
            <Database className="h-5 w-5 text-indigo-500" />
            <h2 className="font-bold text-slate-800">Immutable Audit Register</h2>
          </div>
          <div className="overflow-x-auto max-h-[600px]">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-slate-800 text-white font-bold uppercase tracking-wider z-10">
                <tr>
                  <th className="p-4">Log ID</th>
                  <th className="p-4">Operator Email</th>
                  <th className="p-4">Event Vector</th>
                  <th className="p-4">Target Profile Reference</th>
                  <th className="p-4">Timestamp Logged</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center p-10 text-slate-400 bg-slate-50">No security compliance metrics verified in core memory segments.</td>
                  </tr>
                ) : (
                  auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-mono font-bold text-slate-400">#{log.id}</td>
                      <td className="p-4 font-bold text-slate-800">{log.actorEmail}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-md font-bold text-[9px] tracking-wide border ${
                          log.actionType === 'DOWNLOAD_PDF' ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-blue-50 text-blue-800 border-blue-200'
                        }`}>{log.actionType}</span>
                      </td>
                      <td className="p-4 font-mono font-bold text-blue-600">#CASE-{log.targetedCaseId}</td>
                      <td className="p-4 text-slate-400">{new Date(log.timestamp).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* RENDER TAB 2: GLOBAL DIRECTORY CASES */}
      {activeTab === "cases" && (
        <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-slate-200">
          <div className="p-5 border-b border-slate-200 bg-slate-50/50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-500" />
              <h2 className="font-bold text-slate-800">Global Clinical Cases</h2>
            </div>
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" placeholder="Search parameters..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="overflow-x-auto max-h-[600px]">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Patient Name</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredCases.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/40">
                    <td className="p-4 font-mono font-bold text-slate-400">#{c.id}</td>
                    <td className="p-4 font-bold text-slate-800">{c.fullName}</td>
                    <td className="p-4 font-medium">{c.targetDepartment}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 text-xs font-bold bg-blue-50 text-blue-700 rounded-md uppercase border border-blue-100">{c.status}</span>
                    </td>
                    <td className="p-4 text-center">
                      <button onClick={() => setSelectedCase(c)} className="p-2 bg-white border rounded-lg shadow-sm hover:text-blue-600"><Eye className="h-4 w-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DETAIL DRAWER INTERACTION MODAL */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <span className="font-mono text-xs font-bold bg-white px-3 py-1.5 rounded-lg border border-slate-200">CASE DETAILS #{selectedCase.id}</span>
              <button onClick={() => setSelectedCase(null)} className="p-1 rounded-full hover:bg-slate-200"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-sm font-medium text-slate-600">
              <div className="bg-slate-50 p-4 rounded-xl border">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Patient Verification</p>
                <p className="text-slate-800 font-bold text-base mt-1">{selectedCase.fullName} ({selectedCase.age} yrs)</p>
                {/* Secure rendering of masked field values */}
                <p className="font-mono text-xs mt-2 bg-white px-2.5 py-1 border rounded inline-block">
                  Verified ID: {selectedCase.maskedGovIdNumber || "XXXX-XXXX"}
                </p>
              </div>
              <div className="border-t pt-4">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Chief Complaints</p>
                <p className="text-slate-700 italic bg-blue-50/40 p-3 rounded-lg border border-blue-100">"{selectedCase.primarySymptom}"</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;