import React from "react";

const MetricCard = ({ icon, title, value, subtext, alertState }) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4 group hover:border-blue-300 transition-all duration-300">
      <div className={`h-12 w-12 rounded-xl flex items-center justify-center border transition-colors shrink-0 ${
        alertState 
          ? 'bg-amber-50 border-amber-100 text-amber-600' 
          : 'bg-slate-50 border-slate-100 text-blue-600 group-hover:bg-blue-50 group-hover:border-blue-100'
      }`}>
        {icon}
      </div>
      <div className="overflow-hidden">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block truncate">{title}</p>
        <h4 className="text-xl font-black text-slate-800 tracking-tight mt-0.5">{value}</h4>
        {subtext && <p className="text-[10px] text-slate-400 font-medium mt-0.5 truncate">{subtext}</p>}
      </div>
    </div>
  );
};

export default MetricCard;