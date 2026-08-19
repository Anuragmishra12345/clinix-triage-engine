import React from "react";
import { Award } from "lucide-react";

const BrandIdentity = ({ size = "md", layout = "horizontal" }) => {
  const containerClasses = layout === "horizontal" 
    ? "flex items-center gap-3 cursor-pointer group select-none"
    : "flex flex-col items-center text-center gap-4 cursor-pointer group select-none";

  const emblemWrapperClasses = size === "md"
    ? "h-11 w-11 rounded-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 flex items-center justify-center text-amber-400 border-2 border-amber-500/80 shadow-md shadow-slate-900/10 transition-transform group-hover:scale-105 duration-300 shrink-0"
    : "h-20 w-20 rounded-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 flex items-center justify-center text-amber-400 border-4 border-amber-500 shadow-xl shadow-slate-900/20 transition-transform group-hover:scale-105 duration-300 shrink-0";

  const iconSize = size === "md" ? "h-5 w-5" : "h-10 w-10";

  return (
    <div className={containerClasses}>
      {/* 🏛️ AIIMS-Inspired Prestigious Emblem Mark */}
      <div className={emblemWrapperClasses}>
        <div className="relative flex items-center justify-center">
          <Award className={`${iconSize} drop-shadow-[0_2px_4px_rgba(245,158,11,0.3)]`} />
          {/* Subtle outer vector ring simulating an official seal */}
          <div className="absolute inset-0 rounded-full border border-dashed border-amber-400/40 animate-[spin_40s_linear_infinite]"></div>
        </div>
      </div>

      {/* Structured Institutional Typography */}
      <div className={layout === "horizontal" ? "text-left" : "text-center"}>
        <div className={`font-black tracking-tight text-slate-800 leading-none ${size === "md" ? "text-lg" : "text-3xl"}`}>
          PRIME<span className="text-blue-600">LIFE</span>
        </div>
        <div className={`font-bold uppercase tracking-widest text-slate-400 block ${size === "md" ? "text-[8px] mt-1" : "text-[11px] mt-2"}`}>
          Specialty Hospital & Research Centre
        </div>
        <div className={`text-[7px] font-mono tracking-widest font-black text-amber-600 uppercase mt-0.5 block ${size === "md" ? "" : "text-[9px]"}`}>
          An Institutional Health Node
        </div>
      </div>
    </div>
  );
};

export default BrandIdentity;