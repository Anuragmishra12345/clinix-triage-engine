import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, Terminal, HelpCircle } from "lucide-react";
import BrandIdentity from "./BrandIdentity";

const Footer = () => {
  const navigate = useNavigate();

  return (
    /* 🌟 COMPONENT CHANGES: Swapped bg-white for deep text-contrasting bg-slate-900 with a crisp slate border boundary */
    <footer className="bg-slate-900 border-t border-slate-800 font-medium text-xs text-slate-400 pt-16 pb-8 mt-auto relative z-40">
      
      {/* Upper Column Links Directory Matrix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-slate-800 pb-12 mb-8 text-left">
        
        {/* Institutional Signature Row */}
        <div className="col-span-2 space-y-4">
          <div onClick={() => navigate("/")} className="inline-block bg-white/5 p-3 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
            <BrandIdentity size="md" layout="horizontal" isDarkBg={true} />
            {/* Swapping in the updated prestige branding component */}
          </div>
          <p className="max-w-xs leading-relaxed text-slate-400 text-xs font-medium">
            Prime Life Specialty Hospital acts as an official healthcare infrastructure node, combining robust diagnostic capability tracks with automated transactional processing engines.
          </p>
        </div>

        <div>
          <h4 className="font-black text-slate-200 uppercase tracking-wider text-[10px] mb-4">Operations Gateway</h4>
          <ul className="space-y-2.5 font-bold text-slate-400">
            <li onClick={() => navigate("/login")} className="hover:text-white cursor-pointer transition-colors flex items-center gap-1.5"><Terminal className="h-3.5 w-3.5 text-blue-500" /> Portal Intake</li>
            <li onClick={() => navigate("/departments")} className="hover:text-white cursor-pointer transition-colors">Specialized Sorting</li>
            <li onClick={() => navigate("/facilities")} className="hover:text-white cursor-pointer transition-colors">Physical Infrastructure</li>
          </ul>
        </div>

        <div>
          <h4 className="font-black text-slate-200 uppercase tracking-wider text-[10px] mb-4">Statutory Directives</h4>
          <ul className="space-y-2.5 font-bold text-slate-400">
            <li className="hover:text-white cursor-pointer transition-colors">Data Masking Matrix</li>
            <li className="hover:text-white cursor-pointer transition-colors">Immutable Audit Ledger</li>
            <li className="hover:text-white cursor-pointer transition-colors">EMR Serialization</li>
          </ul>
        </div>

        <div>
          <h4 className="font-black text-slate-200 uppercase tracking-wider text-[10px] mb-4">Corporate Matrix</h4>
          <ul className="space-y-2.5 font-bold text-slate-400">
            <li className="hover:text-white cursor-pointer transition-colors">Historical Records</li>
            <li className="hover:text-white cursor-pointer transition-colors">Accomplishments</li>
            <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-1.5"><HelpCircle className="h-3.5 w-3.5 text-amber-500" /> Support Desk</li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Parameter Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 pt-4 text-slate-500">
        <div className="flex items-center gap-2 text-left">
          <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
          <span className="font-semibold leading-relaxed text-[11px]">
            &copy; 2026 Prime Life Specialty Hospital & Research Centre. All structural systems, routing engines, and encrypted log tracking configurations are fully active. All rights reserved globally.
          </span>
        </div>
        <div className="flex gap-4 font-bold text-xs shrink-0 text-slate-400">
          <span className="hover:text-white cursor-pointer transition-colors">Legal Terms</span>
          <span className="text-slate-700 select-none">•</span>
          <span className="hover:text-white cursor-pointer transition-colors">Privacy Safeguards</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;