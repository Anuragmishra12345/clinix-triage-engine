import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Heart, Brain, Activity, Bone, Sparkles, UserCheck, 
  Users2, ArrowUpRight, ArrowLeft, Clock, ShieldAlert, CheckCircle2 
} from "lucide-react";

const DepartmentsPage = () => {
  const navigate = useNavigate();
  const [selectedDept, setSelectedDept] = useState(null);

  // Expanded to include all 6 full infrastructure triage tracks
  const tracks = [
    {
      id: "cardiology",
      icon: <Heart className="text-rose-600" />,
      name: "Cardiology Division",
      code: "SYS-DEPT-CARD",
      scope: "Coronary Assessment, Hemodynamic Profiling, & Triage",
      load: "Optimal Throughput",
      details: {
        headPhysician: "Dr. Arvind Sharma",
        waitMetric: "4 - 8 Mins",
        infrastructure: "Dual-axis catheterization laboratories, fractional flow reserve tracking, and non-invasive hemodynamic monitoring pods.",
        procedures: ["Acute Coronary Syndrome Triage", "Structural Heart Mapping", "Advanced Electrocardiography"]
      }
    },
    {
      id: "neurology",
      icon: <Brain className="text-blue-600" />,
      name: "Neurology Division",
      code: "SYS-DEPT-NEUR",
      scope: "Neurovascular Analysis & Critical Brain Interventions",
      load: "High Availability",
      details: {
        headPhysician: "Dr. K. C. Mishra",
        waitMetric: "10 - 12 Mins",
        infrastructure: "25-channel neuro-telemetry arrays, ultra-high-resolution digital electroencephalogram suites, and acute stroke treatment bays.",
        procedures: ["Acute Cerebrovascular Monitoring", "Cognitive Assessment Profiles", "Neuromuscular Conductivity Testing"]
      }
    },
    {
      id: "pulmonology",
      icon: <Activity className="text-amber-600" />,
      name: "Pulmonology Division",
      code: "SYS-DEPT-PULM",
      scope: "Respiratory Triage & Ventilatory Airway System Tuning",
      load: "Optimal Throughput",
      details: {
        headPhysician: "Dr. Rajesh Gupta",
        waitMetric: "5 - 7 Mins",
        infrastructure: "Modular body plethysmography chambers, high-efficiency bronchoscopy bays, and digital blood-gas management interfaces.",
        procedures: ["Ventilatory Optimization", "Chronic Airway Resistance Scoring", "Sleep-Apnea Diagnostics Architecture"]
      }
    },
    {
      id: "orthopedics",
      icon: <Bone className="text-indigo-600" />,
      name: "Orthopedics Division",
      code: "SYS-DEPT-ORTH",
      scope: "Musculoskeletal Realignment & Complex Articular Triage",
      load: "Optimal Throughput",
      details: {
        headPhysician: "Dr. S. K. Nair",
        waitMetric: "8 - 15 Mins",
        infrastructure: "Computer-assisted surgical navigators, dynamic stress radiograph frames, and advanced specialized physiotherapy cells.",
        procedures: ["Joint Reconstruction Profiling", "Acute Fracture Stabilization", "Articular Cartilage Mapping"]
      }
    },
    {
      id: "dermatology",
      icon: <Sparkles className="text-pink-600" />,
      name: "Dermatology Division",
      code: "SYS-DEPT-DERM",
      scope: "Cutaneous Diagnostics & Advanced Dermal Pathology Evaluation",
      load: "High Availability",
      details: {
        headPhysician: "Dr. Meera Deshmukh",
        waitMetric: "3 - 6 Mins",
        infrastructure: "Polarized dermoscopy matrices, high-frequency photodynamic therapy modules, and specialized biopsy testing cleanrooms.",
        procedures: ["Dermal Pathology Tracking", "Microscopic Cutaneous Mapping", "Chronic Skin Condition Stabilization"]
      }
    },
    {
      id: "pediatrics",
      icon: <UserCheck className="text-emerald-600" />,
      name: "Pediatrics Triage",
      code: "SYS-DEPT-PEDI",
      scope: "Neonatal Optimization & General Juvenile Clinical Care",
      load: "Immediate Access",
      details: {
        headPhysician: "Dr. Ritu Choudhary",
        waitMetric: "0 - 4 Mins",
        infrastructure: "Dedicated environmental neonatal incubators, customized non-invasive pediatric vital monitors, and low-stress child triage zones.",
        procedures: ["Neonatal Vital Calibration", "Acute Juvenile Distress Response", "Developmental Landmark Auditing"]
      }
    }
  ];

  // RENDER LAYER A: EXTENDED DEPARTMENT DETAIL PREVIEW
  if (selectedDept) {
    return (
      <div className="py-12 bg-slate-50 min-h-screen animate-in fade-in duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <button 
            onClick={() => setSelectedDept(null)}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold text-xs mb-8 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Specialties
          </button>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header Jumbotron */}
            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-sm">
                  {selectedDept.icon}
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-800 tracking-tight">{selectedDept.name}</h1>
                  <span className="font-mono text-xs font-bold text-slate-400 block mt-0.5">{selectedDept.code}</span>
                </div>
              </div>
              <button 
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-3 rounded-xl text-xs transition-all shadow-md shadow-blue-600/10"
              >
                File Intake for this Department <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Content Matrix */}
            <div className="p-8 space-y-6 text-sm text-slate-600">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Attending Chief</span>
                  <p className="font-bold text-slate-800">{selectedDept.details.headPhysician}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Live Wait Index</span>
                  <p className="font-bold text-emerald-600 flex items-center gap-1.5">
                    <Clock className="h-4 w-4" /> {selectedDept.details.waitMetric}
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Throughput Allocation</span>
                  <p className="font-bold text-blue-600 uppercase text-xs tracking-wider">{selectedDept.load}</p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinical Infrastructure Overview</h3>
                <p className="leading-relaxed font-medium text-slate-600 bg-slate-50/40 p-4 rounded-xl border border-slate-200/60">
                  {selectedDept.details.infrastructure}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Core Procedures</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedDept.details.procedures.map((proc, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-white p-3 border border-slate-100 rounded-xl shadow-sm">
                      <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                      <span className="font-semibold text-slate-700 text-xs">{proc}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    );
  }

  // RENDER LAYER B: MASTER 6-TRACK DISPLAY MATRIX
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Specialized Medical Divisions</h1>
            <p className="text-xs text-slate-500 font-medium mt-1">Direct algorithmic routing endpoints for structural hospital consultation files.</p>
          </div>
          <button 
            onClick={() => navigate("/login")}
            className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-blue-600/10"
          >
            Lodge Direct Intake File <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((dept, index) => (
            <div 
              key={index}
              onClick={() => setSelectedDept(dept)}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-blue-500 hover:shadow-md cursor-pointer group transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="h-10 w-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-blue-50 transition-colors">
                    {dept.icon}
                  </div>
                  <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                    {dept.code}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm tracking-tight group-hover:text-blue-600 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium mt-1.5">
                    {dept.scope}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-semibold text-slate-400">
                <span className="flex items-center gap-1 group-hover:text-slate-600 transition-colors">
                  <Users2 className="h-3.5 w-3.5" /> Inspect Architecture
                </span>
                <span className="text-blue-600 font-bold uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                  {dept.load}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default DepartmentsPage;