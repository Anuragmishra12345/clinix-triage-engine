import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ShieldAlert } from "lucide-react";

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/admin/audit-trail", {
          headers: { "Authorization": `Bearer ${user.token}` }
        });
        if (res.ok) {
          const data = await res.json();
          // Sort descending to keep latest activities on top
          setLogs(data.sort((a, b) => b.id - a.id));
        }
      } catch (e) { console.error("Audit processing failure", e); }
    };
    fetchLogs();
  }, [user.token]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-2">
          <ShieldAlert className="h-8 w-8 text-blue-600" /> System Audit Compliance Register
        </h1>
        <p className="text-slate-500 text-sm">Immutable recording index tracking live clinician mutations and operational context metrics</p>
      </div>

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800 text-white text-xs font-bold uppercase tracking-wider">
                <th className="p-4 border-b border-slate-700">Record ID</th>
                <th className="p-4 border-b border-slate-700">Actor Entity</th>
                <th className="p-4 border-b border-slate-700">Action Type</th>
                <th className="p-4 border-b border-slate-700">Context Summary Metadata Details</th>
                <th className="p-4 border-b border-slate-700">Execution Thread Trace (Correlation ID)</th>
                <th className="p-4 border-b border-slate-700">Timestamp Reference</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-200 text-slate-700">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-8 text-slate-400 font-medium">No system security events recorded within runtime database blocks.</td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-mono font-bold text-xs text-slate-500">#{log.id}</td>
                    <td className="p-4 font-semibold text-slate-800">{log.actor}</td>
                    <td className="p-4">
                      <span className="bg-blue-50 text-blue-700 border border-blue-100 rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wide">{log.action}</span>
                    </td>
                    <td className="p-4 max-w-xs truncate text-xs font-medium text-slate-600" title={log.details}>{log.details}</td>
                    <td className="p-4 font-mono text-xs text-indigo-600 font-semibold bg-indigo-50/30 px-2 py-1 rounded border border-indigo-50">{log.correlationId}</td>
                    <td className="p-4 text-xs text-slate-400 font-medium">{new Date(log.timestamp).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;