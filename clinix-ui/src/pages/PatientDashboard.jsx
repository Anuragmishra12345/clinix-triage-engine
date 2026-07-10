import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ShieldAlert, CheckCircle } from "lucide-react";

const PatientDashboard = () => {
  const { user } = useContext(AuthContext);
  const [symptom, setSymptom] = useState("");
  const [dept, setDept] = useState("CARDIOLOGY");
  const [createdCase, setCreatedCase] = useState(null);
  const [error, setError] = useState("");

  const handleFileCase = async (e) => {
    e.preventDefault();
    setError("");
    setCreatedCase(null);
    try {
      const res = await fetch("http://localhost:8080/api/cases/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user.token}`
        },
        body: JSON.stringify({ primarySymptom: symptom, targetDepartment: dept }),
      });
      if (!res.ok) throw new Error("Failed to file medical admission file request.");
      const data = await res.json();
      setCreatedCase(data);
      setSymptom("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-2">Patient Intake Center</h1>
      <p className="text-slate-500 mb-8">Submit your current physiological distress details below for dynamic triage parsing.</p>

      <div className="grid md:grid-cols-5 gap-8">
        <form onSubmit={handleFileCase} className="md:col-span-3 bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
          <h3 className="text-lg font-bold text-slate-800 border-b pb-2">New Consultation Request</h3>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Target Department</label>
            <select value={dept} onChange={(e) => setDept(e.target.value)} className="w-full px-4 py-2 border rounded-xl bg-white text-sm font-medium">
              <option value="CARDIOLOGY">CARDIOLOGY (Heart & Vascular)</option>
              <option value="NEUROLOGY">NEUROLOGY (Brain & Nervous System)</option>
              <option value="PULMONOLOGY">PULMONOLOGY (Respiratory & Lungs)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Primary Symptoms Description</label>
            <textarea required rows="4" value={symptom} onChange={(e) => setSymptom(e.target.value)} className="w-full px-4 py-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Please type your symptoms clearly. Explicit warning metrics (e.g. chest pain, numbness) will increase severity scores automatically..."/>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl shadow transition text-sm">File Emergency Admission Request</button>
        </form>

        <div className="md:col-span-2 space-y-4">
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 text-sm font-semibold">{error}</div>}
          
          {createdCase && (
            <div className="bg-white p-6 rounded-2xl shadow-md border border-emerald-200 bg-gradient-to-br from-white to-emerald-50/20">
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-md mb-3">
                <CheckCircle className="h-5 w-5" /> Triage Successful
              </div>
              <div className="space-y-2.5 text-sm">
                <p className="text-slate-600"><strong>Case ID Reference:</strong> <span className="bg-slate-100 font-mono px-2 py-0.5 rounded text-xs text-slate-800">#{createdCase.id}</span></p>
                <p className="text-slate-600"><strong>Routed Division:</strong> {createdCase.targetDepartment}</p>
                <div className="p-3 bg-white border rounded-xl flex justify-between items-center shadow-sm">
                  <span className="text-slate-600 font-medium">Triage Priority Score:</span>
                  <span className={`px-2.5 py-1 rounded-full font-bold text-xs ${createdCase.severityScore >= 80 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>{createdCase.severityScore} / 100</span>
                </div>
                <p className="text-slate-600"><strong>Live Status:</strong> <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-bold text-xs uppercase tracking-wider">{createdCase.status}</span></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;