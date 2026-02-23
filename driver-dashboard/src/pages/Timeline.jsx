import { useState, useMemo } from 'react';
import SentimentBadge from '../components/SentimentBadge';
import { feedbackEntries, drivers } from '../data/mockData';

export default function Timeline() {
  const [entityFilter, setEntityFilter] = useState('all');
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [driverFilter, setDriverFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(20);

  const filteredEntries = useMemo(() => {
    let list = [...feedbackEntries];
    if (entityFilter !== 'all') list = list.filter((fb) => fb.entityType === entityFilter);
    if (sentimentFilter !== 'all') list = list.filter((fb) => fb.sentiment === sentimentFilter);
    if (driverFilter !== 'all') list = list.filter((fb) => fb.driverId === driverFilter);
    return list;
  }, [entityFilter, sentimentFilter, driverFilter]);

  const entityIcons = { driver: '🚗', trip: '🛣️', app: '📱', marshal: '🛡️' };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12 bg-[#f4f7f9]">
      {/* Header */}
      <div className="text-center space-y-4 animate-fade-in">
        <h2 className="text-xs font-black tracking-[0.5em] text-[#ff4c00] uppercase">Compliance Logs</h2>
        <h1 className="text-4xl sm:text-5xl font-black text-[#002d5b] tracking-tighter uppercase">
          AUDIT <span className="text-[#ff4c00]">TRAIL</span>
        </h1>
        <div className="w-20 h-1.5 bg-[#ff4c00] mx-auto rounded-full"></div>
      </div>

      {/* Filters (Corporate Style) */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm animate-fade-in" style={{ animationDelay: '100ms' }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <select
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-black text-[#002d5b] focus:ring-2 focus:ring-[#ff4c00] outline-none"
            >
              <option value="all">CHANNELS</option>
              {['driver', 'trip', 'app', 'marshal'].map(type => (
                <option key={type} value={type}>{type.toUpperCase()} LOG</option>
              ))}
            </select>
            <select
              value={sentimentFilter}
              onChange={(e) => setSentimentFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-black text-[#002d5b] focus:ring-2 focus:ring-[#ff4c00] outline-none"
            >
              <option value="all">EMOTIONS</option>
              {['Positive', 'Neutral', 'Negative'].map(s => (
                <option key={s} value={s}>{s.toUpperCase()}</option>
              ))}
            </select>
            <select
              value={driverFilter}
              onChange={(e) => setDriverFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-black text-[#002d5b] focus:ring-2 focus:ring-[#ff4c00] outline-none"
            >
              <option value="all">PERSONNEL</option>
              {drivers.map((d) => (
                <option key={d.id} value={d.id}>{d.name.toUpperCase()}</option>
              ))}
            </select>
            <div className="text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {filteredEntries.length} Records Verified
            </div>
        </div>
      </div>

      {/* Timeline List */}
      <div className="space-y-6">
          {filteredEntries.slice(0, visibleCount).map((fb, i) => (
            <div
              key={fb.id}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group animate-fade-in"
              style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
            >
              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* Icon Column */}
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-[#002d5b] group-hover:text-white transition-all">
                  {entityIcons[fb.entityType] || '📝'}
                </div>

                {/* Content Body */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-base font-black text-[#002d5b] uppercase tracking-tight group-hover:text-[#ff4c00] transition-colors font-mono">
                      {fb.driverName}
                    </span>
                    <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
                    <div className="flex items-center gap-2">
                        <SentimentBadge sentiment={fb.sentiment} />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">
                            {fb.score}★
                        </span>
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed italic mb-6 text-sm font-medium">
                    "{fb.text}"
                  </p>

                  {fb.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {fb.tags.map((tag) => (
                        <span key={tag} className="text-[9px] font-black bg-slate-100 text-[#002d5b] px-3 py-1 rounded-full uppercase tracking-tighter">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Timestamp Sidebar */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto gap-4 sm:gap-1 pt-6 sm:pt-0 border-t sm:border-t-0 border-slate-50 flex-shrink-0">
                  <div className="text-xs font-black text-[#002d5b] uppercase tracking-tighter">
                    {new Date(fb.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }).toUpperCase()}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                    {new Date(fb.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Load More Action */}
      {visibleCount < filteredEntries.length && (
        <div className="text-center pt-8">
          <button
            onClick={() => setVisibleCount((v) => v + 24)}
            className="bg-[#002d5b] text-white px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-navy/20 hover:bg-[#ff4c00] hover:scale-105 active:scale-95 transition-all outline-none"
          >
            RETRIEVE MORE LOGS
          </button>
        </div>
      )}

      {filteredEntries.length === 0 && (
        <div className="py-24 text-center bg-white rounded-3xl border border-slate-200 border-dashed">
          <div className="text-6xl mb-6 grayscale opacity-20">📂</div>
          <h2 className="text-lg font-black text-slate-400 uppercase tracking-[0.2em]">Zero verification logs found</h2>
        </div>
      )}
    </div>
  );
}
