export default function KPICard({ title, value, subtitle, icon, delay = 0 }) {
  return (
    <div
      className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl animate-fade-in relative overflow-hidden group hover:scale-[1.02] transition-all"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -mr-12 -mt-12 group-hover:bg-[#ff4c00]/5 transition-colors"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#002d5b] text-white flex items-center justify-center text-xl shadow-lg shadow-navy/10 group-hover:bg-[#ff4c00] transition-colors">
            {icon}
          </div>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</div>
        </div>
        
        <div className="flex items-baseline gap-2">
          <div className="text-4xl font-black text-[#002d5b] tracking-tight">{value}</div>
          {subtitle && (
            <div className="text-[10px] font-black text-[#ff4c00] uppercase tracking-tighter">
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
