import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, Activity, Heart, Brain, Zap, ShieldCheck, Award, 
  Clock, Users, Calendar, Building, Landmark, Mail, Phone, 
  MapPin, MessageSquare, HeartPulse, ChevronRight, Globe, Shield, 
  CheckCircle2, FileText, Stethoscope, HelpCircle, ShieldAlert, Megaphone
} from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [throughputMetric, setThroughputMetric] = useState(14820);

  // Simulate real-time tracking adjustments to show dynamic interface updates
  useEffect(() => {
    const interval = setInterval(() => {
      setThroughputMetric(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Structural mock dataset for advanced interactive grid metrics
  const clinicalStats = [
    { label: "Emergency Intake Index", val: "6.2 Mins Avg", percentage: 94, state: "optimal" },
    { label: "Neurological Critical Capacity", val: "18 Units Clear", percentage: 82, state: "stable" },
    { label: "Cardiology Hemodynamic Throughput", val: "99.4% Success", percentage: 99, state: "optimal" },
    { label: "Pulmonary Ventilatory Active Buffer", val: "32 Available", percentage: 75, state: "stable" }
  ];

  // 🌟 RESTORED: The missing historical timeline data matrix
  const operationalTimeline = [
    { year: "1998", title: "Institutional Foundation", desc: "Prime Life established its primary clinical infrastructure core with a 150-bed localized emergency module." },
    { year: "2008", title: "Specialty Annex Expansion", desc: "Constructed dedicated modular surgical complexes and advanced diagnostic imaging facilities." },
    { year: "2018", title: "Statutory Architecture Transition", desc: "Integrated multi-threaded algorithmic intake frameworks and automated data masking protection engines." },
    { year: "2026", title: "Next-Gen Enterprise Integration", desc: "Deployed the Clinix real-time emergency triage dashboard network across all functional divisions." }
  ];

  // Institutional Notices Dataset for the Circular Card Block
  const institutionalNotices = [
    { date: "July 18, 2026", text: "Schedule of Descriptive Written Examination for Senior Clinical Registrars Allocation Index (CRE-2026).", link: "/login" },
    { date: "July 12, 2026", text: "Opening of Online Patient Registration Portals for Super Specialization Outpatient Consultations.", link: "/departments" },
    { date: "July 05, 2026", text: "Global Institutional Tender Notification for 3-Tesla Digital Resonant Imaging Subsystem Modules.", link: "/facilities" }
  ];

  const hospitalAchievements = [
    { icon: <Award className="text-amber-500 h-6 w-6" />, title: "National Clinical Excellence", rank: "Rank #1 Specialty Node", desc: "Awarded top operational rating for data integration and patient triage management parameters." },
    { icon: <Shield className="text-blue-500 h-6 w-6" />, title: "Statutory Data Security Grade", rank: "Level-3 Zero Variance", desc: "Recognized for implementation of automatic government identification number masking matrices." },
    { icon: <Globe className="text-emerald-500 h-6 w-6" />, title: "Global Health Partner Network", rank: "Affiliated Complex Site", desc: "Connected directly with top tier research hubs to coordinate dynamic medical record syncing frameworks." }
  ];

  const expertPanels = [
    { name: "Dr. Arvind Sharma", role: "Chief of Interventional Cardiology", exp: "24 Yrs Experience", track: "SYS-DEPT-CARD" },
    { name: "Dr. K. C. Mishra", role: "Director of Acute Neurology Units", exp: "21 Yrs Experience", track: "SYS-DEPT-NEUR" },
    { name: "Dr. Ritu Choudhary", role: "Head of Neonatal Optimization", exp: "18 Yrs Experience", track: "SYS-DEPT-PEDI" }
  ];

  const corporateFAQs = [
    { q: "How does the fast-track intake triage sorting matrix function?", a: "When you lodge a digital consultation request, the backend engine immediately parses the chief complaint text against specialized department criteria, automatically calculating a localized severity coefficient to place the record in the correct doctor queue position." },
    { q: "What data safety regulations enforce protection on patient records?", a: "Every record processed through the Clinix system has standard security filters applied instantly at the database serialization level. High-value data properties like identity card strings are rendered as secure, redacted masked views before reaching any client interface." },
    { q: "Can system administrative operators access individual medical histories?", a: "No. The system utilizes hardlocked security contexts. Administrators can inspect global case directory metadata indexes and track operations via the immutable statutory audit access logs table, but individual case sheets are restricted strictly to the attending physician." }
  ];

  return (
    <div className="bg-slate-50 min-h-screen font-sans antialiased text-slate-600 selection:bg-blue-600 selection:text-white">
      
      {/* 🌟 FEATURE 1: CRITICAL NOTICE BULLETIN TICKER */}
      <div className="bg-amber-50 border-b border-amber-200/60 text-amber-900 text-xs py-2.5 px-4 overflow-hidden relative z-20">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <span className="bg-amber-600 text-white font-black px-2 py-0.5 rounded text-[10px] uppercase tracking-wider shrink-0 flex items-center gap-1 shadow-sm">
            <Megaphone className="h-3.5 w-3.5" /> Latest Announcements
          </span>
          <marquee className="font-semibold tracking-wide" scrollamount="4">
            ⚠️ Notice: Registration lines for the upcoming 2026 Senior Residency Session are now fully active online. | Please protect medical access credentials against fraudulent agents. Rely strictly on verified sub-domains.
          </marquee>
        </div>
      </div>

      {/* PREMIUM CORPORATE HERO JUMBOTRON & LAYOUT PODS */}
      <div className="bg-white border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-transparent to-slate-50/30 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/40 shadow-sm">
              <Activity className="h-3.5 w-3.5 animate-pulse text-blue-600" /> Statutory Clinical Triage System Active
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-slate-800 tracking-tight leading-none">
              Enterprise Medical Infrastructure <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Governed by Absolute Precision.</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-500 max-w-2xl font-medium leading-relaxed">
              Welcome to Prime Life Specialty Hospital. Our operational system integrates advanced clinical infrastructure with strict real-time data compliance architectures, ensuring immediate intake routing alongside structural privacy protections.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all text-sm group"
              >
                Access Triage Console 
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate("/departments")}
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-bold px-7 py-4 rounded-xl border border-slate-200 transition-all text-sm shadow-sm hover:border-slate-300"
              >
                Browse Specializations
              </button>
            </div>

            {/* Quick trust metrics row */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-100 max-w-lg">
              <div>
                <p className="text-2xl font-black text-slate-800 tracking-tight">99.98%</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide mt-0.5">Masking Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-800 tracking-tight">ISO 5</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide mt-0.5">Surgical Sterile</p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-800 tracking-tight">6 Tracks</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide mt-0.5">Intake Channels</p>
              </div>
            </div>
          </div>

          {/* REAL-TIME LAB DATA GRAPHICAL SIMULATION DASHBOARD */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-2xl relative border border-slate-800 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
              
              <div className="flex justify-between items-center pb-4 border-b border-slate-800/80">
                <div>
                  <h3 className="text-sm font-bold tracking-tight flex items-center gap-2">
                    <HeartPulse className="h-4 w-4 text-rose-500 animate-pulse" /> Live Infrastructure Workload
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium">System Case Throughput Data Engine</p>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-1 rounded-md border border-slate-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="text-[9px] font-mono font-bold tracking-wide text-emerald-400">SYNCED</span>
                </div>
              </div>

              {/* Graphical Bar Metrics Loops */}
              <div className="space-y-4 mt-6">
                {clinicalStats.map((stat, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">{stat.label}</span>
                      <span className="font-mono font-bold text-slate-200">{stat.val}</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-800">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          stat.state === 'optimal' ? 'bg-gradient-to-r from-blue-500 to-indigo-500' : 'bg-gradient-to-r from-amber-500 to-orange-500'
                        }`}
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Live Counter Block */}
              <div className="mt-6 pt-5 border-t border-slate-800 flex justify-between items-center bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
                <div>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Total Monitored Operations</p>
                  <p className="text-xl font-mono font-black text-blue-400 mt-0.5">{throughputMetric.toLocaleString()}</p>
                </div>
                <button 
                  onClick={() => navigate("/facilities")}
                  className="text-[10px] font-bold text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                >
                  Inspect Nodes <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* 🌟 FEATURE 2: THE NOTICE CIRCULAR BOARD PLUGGED IN DIRECTLY AT THE BOTTOM GRID */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-lg overflow-hidden transition-all duration-300">
              <div className="bg-slate-900 px-5 py-4 border-b border-slate-800 flex items-center justify-between text-white font-bold text-xs uppercase tracking-wider">
                <span className="tracking-wide">Notice Circular Board</span>
                <FileText className="h-4 w-4 text-amber-400" />
              </div>
              
              <div className="p-5 space-y-4">
                {institutionalNotices.map((ntc, i) => (
                  <div key={i} className="border-b border-slate-100 last:border-none pb-3 last:pb-0 text-left text-xs font-semibold">
                    <span className="text-[10px] font-mono font-bold text-blue-600 block mb-1">{ntc.date}</span>
                    <p className="text-slate-600 hover:text-blue-700 cursor-pointer leading-relaxed transition-colors" onClick={() => navigate(ntc.link)}>
                      {ntc.text}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="bg-slate-50 p-3 border-t border-slate-200 text-center">
                <button onClick={() => navigate("/login")} className="text-[10px] font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider flex items-center gap-1 mx-auto transition-colors">
                  View All Archives <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* CORE INSTITUTIONAL ACHIEVEMENTS LAYER */}
      <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200/50">
            Validated Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">Institutional Benchmarks & Authority</h2>
          <p className="text-sm font-medium text-slate-500 leading-relaxed">
            Prime Life maintains strict high-performance targets across clinical execution channels, secure transaction verification protocols, and system processing matrices.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {hospitalAchievements.map((ach, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm transition-all hover:shadow-md border-t-4 border-t-blue-600 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-10 w-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shadow-inner">
                  {ach.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm tracking-tight">{ach.title}</h3>
                  <span className="text-[10px] font-mono font-bold text-blue-600 uppercase block mt-0.5 tracking-wider">{ach.rank}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium pt-2 border-t border-slate-100">{ach.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* THE INTERACTIVE ABOUT US & COMPLIANCE TIMELINE GRID */}
      <div className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-5 space-y-6 sticky top-24">
            <span className="text-xs font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/50">
              Our Journey
            </span>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">An Institutional Overview of Systemic Evolution</h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
              Prime Life Specialty Hospital has operated for nearly three decades as a core hub for complicated diagnostic procedures. Our system infrastructure targets structural reliability, transitioning from static registers to automated data architectures.
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Statutory Accountability Directive</h4>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">All functional architectural operations align strictly with current regional data privacy frameworks and institutional audit criteria.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8 relative border-l-2 border-slate-200 pl-6 sm:pl-8 ml-4">
            {operationalTimeline.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[35px] sm:-left-[43px] top-1 h-6 w-6 rounded-full bg-white border-2 border-slate-300 group-hover:border-blue-600 group-hover:bg-blue-50 flex items-center justify-center transition-all shadow-sm z-10">
                  <div className="h-2 w-2 rounded-full bg-slate-300 group-hover:bg-blue-600 transition-colors"></div>
                </div>
                
                <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-xl transition-all hover:bg-white hover:shadow-sm">
                  <span className="font-mono text-xs font-black text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200/40">{item.year}</span>
                  <h3 className="font-bold text-slate-800 text-sm tracking-tight mt-2.5">{item.title}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* DIRECT INTRODUCTORY INDEX OF SPECIALIZED FACILITY CHANNELS */}
      <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 pb-6 border-b border-slate-200">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200/50 block w-fit mb-3">Attending Leaders</span>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Active Clinical Operations Panel</h2>
            <p className="text-xs text-slate-500 font-medium mt-1">Direct algorithmic tracking access points for senior institutional medical specialists.</p>
          </div>
          <button 
            onClick={() => navigate("/departments")}
            className="mt-4 sm:mt-0 flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs transition-all border shadow-sm border-slate-200"
          >
            Inspect All 6 Tracks <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {expertPanels.map((doc, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="h-10 w-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-xs font-bold font-mono text-blue-600">
                    {doc.name.split(' ').map(n => n[0]).slice(1).join('') || "MD"}
                  </div>
                  <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-50 border px-2 py-0.5 rounded">{doc.track}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm tracking-tight">{doc.name}</h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{doc.role}</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-semibold text-slate-400">
                <span>Clearance Verified</span>
                <span className="text-blue-600 font-bold">{doc.exp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INTERACTIVE DYNAMIC CORPORATE FAQ COMPONENT */}
      <div className="bg-white border-t border-slate-200 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/50">Information Ledger</span>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">System Operational Clarifications</h2>
            <p className="text-xs sm:text-sm font-medium text-slate-500">Examine details regarding automated data pipelines, masking mechanics, and security parameters.</p>
          </div>

          <div className="space-y-4">
            {corporateFAQs.map((faq, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl border border-slate-200/60 overflow-hidden transition-all duration-300">
                <button
                  onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                  className="w-full text-left p-5 flex justify-between items-center bg-white hover:bg-slate-50/60 transition-colors outline-none"
                >
                  <span className="font-bold text-slate-800 text-xs sm:text-sm flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-blue-500 shrink-0" /> {faq.q}
                  </span>
                  <span className={`text-xl font-bold transition-transform duration-200 ${activeFAQ === idx ? 'rotate-45 text-red-500' : 'text-slate-400'}`}>+</span>
                </button>
                {activeFAQ === idx && (
                  <div className="p-5 border-t border-slate-100 bg-slate-50/50 font-medium text-xs sm:text-sm leading-relaxed text-slate-500 animate-in slide-in-from-top-2 duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ADVANCED INTERACTIVE INSTITUTIONAL CONTACT CENTER */}
      <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl p-8 sm:p-12 text-white shadow-2xl grid lg:grid-cols-12 gap-12 items-center relative border border-slate-800 overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl"></div>
          
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 bg-blue-900/40 px-3 py-1 rounded-full border border-blue-800/40">Communications Node</span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-3">Connect with Systems Administration</h2>
              <p className="text-xs text-slate-400 font-medium mt-1 leading-relaxed">Reach our legal compliance, tech support, or corporate clinical scheduling branches directly.</p>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-blue-400 shadow-sm"><Phone className="h-4 w-4" /></div>
                <div><p className="text-[9px] text-slate-500 font-bold uppercase">Emergency Coordination Hotline</p><p className="font-bold text-slate-200">+1 (800) 555-TRIAGE</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-indigo-400 shadow-sm"><Mail className="h-4 w-4" /></div>
                <div><p className="text-[9px] text-slate-500 font-bold uppercase">Statutory Compliance Mailbox</p><p className="font-bold text-slate-200">compliance@primelife.health</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-emerald-400 shadow-sm"><MapPin className="h-4 w-4" /></div>
                <div><p className="text-[9px] text-slate-500 font-bold uppercase">Physical Infrastructure Axis</p><p className="font-bold text-slate-200">Complex Block 42, Specialty Core, IN</p></div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-950/40 p-6 sm:p-8 rounded-2xl border border-slate-800 max-w-xl mx-auto w-full">
            <form onSubmit={(e) => { e.preventDefault(); alert("Communications string buffered inside execution logs."); }} className="space-y-4 text-xs font-semibold">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Your Full Name</label>
                  <input type="text" required className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 outline-none focus:border-blue-500 font-medium" placeholder="Operator Profile Name" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Return Address Mail</label>
                  <input type="email" required className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 outline-none focus:border-blue-500 font-medium" placeholder="name@domain.com" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Target Communication Category</label>
                <select className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 outline-none focus:border-blue-500 font-bold">
                  <option>General Infrastructure Inquiry</option>
                  <option>Statutory Privacy / Record Audit Request</option>
                  <option>Physician Workspace Onboarding Support</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Message Data Core String</label>
                <textarea rows="3" required className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 outline-none focus:border-blue-500 font-medium" placeholder="Provide complete parameter descriptions regarding your query details..."></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-600/10 flex items-center justify-center gap-2">
                <MessageSquare className="h-4 w-4" /> Dispatch Communications Payload
              </button>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
};

export default HomePage;