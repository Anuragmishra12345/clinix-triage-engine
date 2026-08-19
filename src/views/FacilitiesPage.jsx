import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Cpu, Eye, Database, Server, ShieldCheck, HeartPulse, HardDrive,
  ArrowLeft, ArrowUpRight, CheckCircle2, Building2, Wrench, ShieldAlert 
} from "lucide-react";

const FacilitiesPage = () => {
  const navigate = useNavigate();
  const [selectedFacility, setSelectedFacility] = useState(null);

  // Expanded from 3 to 6 complete structural clinical facilities complexes
  const complexes = [
    {
      id: "surgical-theaters",
      icon: <Cpu className="h-6 w-6 text-blue-600" />,
      title: "Modular Surgical Theaters",
      spec: "Class 100 Laminar Flow Frameworks",
      desc: "Fully integrated surgical pods incorporating real-time monitoring and high-efficiency filtration to enforce absolute clinical sterility control vectors.",
      details: {
        zoneCode: "COMPLEX-ALPHA-ST",
        certification: "ISO 5 (Class 100) Compliance",
        hardware: "Dräger ceiling supply units, Maquet operating columns, and high-frequency active climate control balancing nodes.",
        subsystems: ["Positive Pressure Sterility Barrier", "Real-Time Vital Signal Telemetry Routing", "Automated Anaesthetic Gas Cleansing"]
      }
    },
    {
      id: "diagnostic-imaging",
      icon: <Eye className="h-6 w-6 text-indigo-600" />,
      title: "Diagnostic Imaging Complex",
      spec: "3-Tesla MRI & 128-Slice CT Engines",
      desc: "Advanced non-invasive radiological systems optimized to deliver high-resolution mapping for targeted clinical diagnosis.",
      details: {
        zoneCode: "COMPLEX-BETA-DI",
        certification: "AERB Radiologic Health Clearance",
        hardware: "Siemens MAGNETOM 3T MRI Core, GE Revolution 128-Slice Smart CT Scanner, and high-speed digital picture archival clusters (PACS).",
        subsystems: ["Ultra-High-Field Structural Neuro-Imaging", "Low-Dose Automated Radiation Modulation", "Sub-Millimeter Articular Tissue Definition"]
      }
    },
    {
      id: "digital-biobank",
      icon: <Database className="h-6 w-6 text-emerald-600" />,
      title: "Digital Biobank & Laboratory",
      spec: "Statutory Cryo-Storage Security Matrices",
      desc: "Highly secured processing infrastructure governing institutional biological assets under strict statutory data tracking mandates.",
      details: {
        zoneCode: "COMPLEX-GAMMA-DB",
        certification: "NABL Institutional Bio-Safety L3",
        hardware: "Thermo Scientific cryogenic automated vapor liquid systems, Beckman Coulter hematology pipelines, and micro-array biological diagnostic cells.",
        subsystems: ["Immutable Barcode Specimen Ledger Sequence", "Continuous Micro-Climate Temperature Supervision", "Zero-Variance Patient Sample Privacy Anonymization Engine"]
      }
    },
    {
      id: "triage-compute",
      icon: <Server className="h-6 w-6 text-slate-700" />,
      title: "Triage Compute Architecture",
      spec: "High-Availability Internal Cluster Nodes",
      desc: "The secure processing engine governing Clinix live case sorting queues, automated threat tracking algorithms, and administrative audit streams.",
      details: {
        zoneCode: "COMPLEX-SIGMA-TC",
        certification: "HIPAA & Statutory Data Privacy Hardened",
        hardware: "Dual-redundant virtualization server frames, isolated PostgreSQL runtime database layers, and multi-threaded processing worker daemons.",
        subsystems: ["Real-Time Severity Coefficient Computation", "Automated Administrative Log Ingestion Pipelines", "Encrypted Patient Data Transit Control Channels"]
      }
    },
    {
      id: "cardiac-cath-lab",
      icon: <HeartPulse className="h-6 w-6 text-rose-600" />,
      title: "Interventional Cath Suite",
      spec: "Biplane Angiography Structural Pods",
      desc: "Specialized clinical environment engineered specifically for emergency coronary realignments, angiography, and pacemaking matrix insertions.",
      details: {
        zoneCode: "COMPLEX-DELTA-CL",
        certification: "NABH Emergency Cardiac Clearance",
        hardware: "Philips Azurion biplane x-ray imaging layout, intra-aortic balloon pump balancing configurations, and micro-catheter diagnostic modules.",
        subsystems: ["Live Coronary Lumen Hemodynamic Readouts", "Immediate Contrast Jet Density Mapping", "Dynamic Mechanical Cardiac Support Interfacing"]
      }
    },
    {
      id: "central-sterilization",
      icon: <HardDrive className="h-6 w-6 text-amber-600" />,
      title: "Sterile Logistics Center",
      spec: "Automated CSSD Thermal Decontamination",
      desc: "The central processing operational core handling multi-stage chemical wash parameters, vacuum sterilization, and sterile equipment redistribution pipelines.",
      details: {
        zoneCode: "COMPLEX-EPSILON-CS",
        certification: "EN 285 Steam Sterilization Confirmed",
        hardware: "Getinge heavy-duty class autoclaves, multi-stage enzymatic ultrasonic washer units, and independent electronic moisture check instrumentation.",
        subsystems: ["Batch Tag tracking Validation Ledgering", "Triple Vacuum Air Separation Check Sequences", "High-Precision Surgical Pack Hermetic Sealing Monitors"]
      }
    }
  ];

  // RENDER LAYER A: HIGH-FIDELITY SINGLE FACILITY DETAILED EXPANSION
  if (selectedFacility) {
    return (
      <div className="py-12 bg-slate-50 min-h-screen animate-in fade-in duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <button 
            onClick={() => setSelectedFacility(null)}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold text-xs mb-8 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Infrastructure Index
          </button>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header Area */}
            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-sm">
                  {selectedFacility.icon}
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-800 tracking-tight">{selectedFacility.title}</h1>
                  <span className="font-mono text-xs font-bold text-slate-400 block mt-0.5">{selectedFacility.spec}</span>
                </div>
              </div>
              <button 
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-3 rounded-xl text-xs transition-all shadow-md shadow-blue-600/10"
              >
                Access Portal Console <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Detailed Metadata Grid */}
            <div className="p-8 space-y-6 text-sm text-slate-600">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Zone Designation</span>
                  <p className="font-mono font-bold text-slate-800 text-xs mt-0.5">{selectedFacility.details.zoneCode}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Operational Standard</span>
                  <p className="font-bold text-emerald-600 flex items-center gap-1.5 text-xs">
                    <ShieldCheck className="h-4 w-4 shrink-0" /> {selectedFacility.details.certification}
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Status Protocol</span>
                  <p className="font-bold text-blue-600 uppercase text-xs tracking-wider">Active & Validated</p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Wrench className="h-3.5 w-3.5" /> Hardware Configurations Installed</h3>
                <p className="leading-relaxed font-medium text-slate-600 bg-slate-50/40 p-4 rounded-xl border border-slate-200/60">
                  {selectedFacility.details.hardware}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Building2 className="h-3.5 w-3.5" /> Automated Operational Subsystems</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedFacility.details.subsystems.map((sub, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-white p-3 border border-slate-100 rounded-xl shadow-sm">
                      <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                      <span className="font-semibold text-slate-700 text-xs">{sub}</span>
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
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 Bash px-3 py-1 rounded-full border border-blue-200/40">
            Institutional Operations
          </span>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">
            Advanced Clinical Infrastructure
          </h1>
          <p className="text-sm font-medium text-slate-500 leading-relaxed">
            Prime Life maintains top-tier diagnostic hardware configurations, operating strictly under corporate and national healthcare stability directives.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {complexes.map((facility, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedFacility(facility)}
              className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md cursor-pointer group hover:border-blue-500 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center shadow-inner group-hover:bg-blue-50 transition-colors">
                  {facility.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 tracking-tight text-base group-hover:text-blue-600 transition-colors">
                    {facility.title}
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400 block mt-0.5 uppercase tracking-wider">
                    {facility.spec}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium pt-3 border-t border-slate-100">
                  {facility.desc}
                </p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-emerald-600">
                  <ShieldCheck className="h-4 w-4" /> Operational & Validated
                </span>
                <span className="text-slate-400 font-bold group-hover:text-blue-500 transition-colors flex items-center gap-0.5">
                  Inspect <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default FacilitiesPage;