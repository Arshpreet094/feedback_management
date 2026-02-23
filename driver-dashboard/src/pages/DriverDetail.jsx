import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import SentimentBadge from '../components/SentimentBadge';
import { drivers, feedbackEntries, driverTrends, driverTagBreakdown } from '../data/mockData';

export default function DriverDetail() {
  const { driverId } = useParams();

  const driver = useMemo(() => drivers.find((d) => d.id === driverId), [driverId]);
  const trend = useMemo(() => driverTrends[driverId] || [], [driverId]);
  const tagBreakdown = useMemo(() => driverTagBreakdown[driverId] || [], [driverId]);
  const driverFeedbacks = useMemo(
    () => feedbackEntries.filter((fb) => fb.driverId === driverId),
    [driverId]
  );

  if (!driver) {
    return (
      <div className="min-h-screen pt-40 px-4 flex items-center justify-center bg-[#f4f7f9]">
        <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-xl text-center max-w-md w-full animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-4xl mx-auto mb-6">
            🔍
          </div>
          <h2 className="text-2xl font-black text-[#002d5b] uppercase tracking-tight mb-3">Personnel Not Found</h2>
          <p className="text-slate-500 mb-8 font-medium">The requested identifier does not match our verified records.</p>
          <Link
            to="/"
            className="w-full bg-[#002d5b] text-white py-4 rounded-full text-[10px] font-black uppercase tracking-widest inline-block shadow-lg shadow-navy/20 hover:bg-[#ff4c00] transition-all"
          >
            RETURN TO DIRECTORY
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 sm:pt-40 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 bg-[#f4f7f9]">
      {/* Breadcrumb */}
      <div className="animate-fade-in mb-8">
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-black tracking-widest text-[#002d5b] hover:text-[#ff4c00] transition-all group">
          <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
          BACK TO DASHBOARD
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl animate-fade-in relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -mr-12 -mt-12"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-3xl bg-[#002d5b] text-white flex items-center justify-center text-4xl font-black shadow-2xl shadow-navy/20 mb-6 group hover:scale-105 transition-transform">
                {driver.name[0]}
              </div>
              <h1 className="text-2xl font-black text-[#002d5b] uppercase tracking-tight">{driver.name}</h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Personnel ID: {driver.id}</p>
              
              <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Audit Score</div>
                  <div className="text-2xl font-black text-[#002d5b]">{driver.avgScore}★</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Logs</div>
                  <div className="text-2xl font-black text-[#002d5b]">{driver.totalTrips}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tag Breakdown Bar Chart */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h3 className="text-xs font-black text-[#002d5b] uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">Topic Mentions</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tagBreakdown} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="tag" tick={{ fontSize: 10, fontWeight: 900, fill: '#002d5b' }} width={80} />
                  <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="count" fill="#ff4c00" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Feedback Logs */}
        <div className="lg:col-span-8 space-y-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
           {/* Trend Area Chart */}
           <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
             <h3 className="text-xs font-black text-[#002d5b] uppercase tracking-widest mb-8 border-b border-slate-100 pb-4">Sentiment Stability</h3>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trend}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#002d5b" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#002d5b" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: 9, fontWeight: 700, fill: '#64748b' }} 
                        tickFormatter={(d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    />
                    <YAxis domain={[0, 5]} tick={{ fontSize: 9, fontWeight: 700, fill: '#64748b' }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="score" stroke="#002d5b" strokeWidth={3} fillOpacity={1} fill="url(#scoreGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
           </div>

           <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
             <h2 className="text-xl font-black text-[#002d5b] uppercase tracking-tight mb-8 border-b border-slate-100 pb-6 flex items-center gap-3">
                <span className="text-[#ff4c00]">Verification</span> Feedbacks
             </h2>
             
             <div className="space-y-6">
                {driverFeedbacks.map((fb) => (
                  <div key={fb.id} className="p-6 rounded-2xl bg-slate-50 border border-transparent hover:border-slate-200 hover:bg-white transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <SentimentBadge sentiment={fb.sentiment} />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-2 py-1 rounded-lg border border-slate-100">
                          LOG ID: {fb.id.slice(-4)}
                        </span>
                      </div>
                      <div className="text-[10px] font-black text-[#002d5b] uppercase tracking-tighter">
                        {new Date(fb.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                    <p className="text-slate-600 font-medium italic mb-6 leading-relaxed">"{fb.text}"</p>
                    <div className="flex flex-wrap gap-2">
                      {fb.tags.map(tag => (
                        <span key={tag} className="text-[9px] font-black bg-white text-[#002d5b] px-3 py-1 rounded-full uppercase tracking-tighter border border-slate-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                
                {driverFeedbacks.length === 0 && (
                  <div className="py-20 text-center">
                    <div className="text-4xl mb-4 grayscale opacity-20">📭</div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No verified logs recorded</p>
                  </div>
                )}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
