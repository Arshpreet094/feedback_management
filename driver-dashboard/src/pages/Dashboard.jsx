import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import KPICard from '../components/KPICard';
import SentimentBadge from '../components/SentimentBadge';
import { drivers, feedbackEntries, getSummaryStats } from '../data/mockData';

export default function Dashboard() {
  const [dateRange, setDateRange] = useState(30);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('avgScore');
  const [sortDir, setSortDir] = useState('desc');
  const [scoreFilter, setScoreFilter] = useState('all');
  const [expandedDriver, setExpandedDriver] = useState(null);

  const stats = useMemo(() => getSummaryStats(dateRange), [dateRange]);

  const sentimentData = [
    { name: 'Positive', value: stats.positive, color: '#10b981' },
    { name: 'Neutral', value: stats.neutral, color: '#f59e0b' },
    { name: 'Negative', value: stats.negative, color: '#ef4444' },
  ];

  const filteredDrivers = useMemo(() => {
    let list = [...drivers];
    if (searchQuery) {
      list = list.filter((d) =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (scoreFilter === 'green') list = list.filter((d) => d.avgScore >= 4.0);
    else if (scoreFilter === 'amber') list = list.filter((d) => d.avgScore >= 2.5 && d.avgScore < 4.0);
    else if (scoreFilter === 'red') list = list.filter((d) => d.avgScore < 2.5);

    list.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      return sortDir === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
    });
    return list;
  }, [searchQuery, sortBy, sortDir, scoreFilter]);

  const handleSort = (col) => {
    if (sortBy === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('desc'); }
  };

  const getRowColor = (score) => {
    if (score >= 4.0) return 'border-l-emerald-500';
    if (score >= 2.5) return 'border-l-amber-500';
    return 'border-l-red-500';
  };

  const getScoreBg = (score) => {
    if (score >= 4.0) return 'bg-emerald-500/20 text-emerald-400';
    if (score >= 2.5) return 'bg-amber-500/20 text-amber-400';
    return 'bg-red-500/20 text-red-400';
  };

  const driverRecentFeedback = (driverId) =>
    feedbackEntries.filter((fb) => fb.driverId === driverId).slice(0, 5);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1e293b] border border-[#334155] rounded-lg px-3 py-2 shadow-xl">
          <p className="text-sm font-medium text-white">{payload[0].name}</p>
          <p className="text-xs text-slate-400">{payload[0].value} feedbacks</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 sm:space-y-12 bg-[#f4f7f9]">
      {/* Header Section reminiscent of the reference image style */}
      <div className="text-center space-y-4 animate-fade-in">
        <h2 className="text-xs font-black tracking-[0.5em] text-[#ff4c00] uppercase">Sentiment Engine</h2>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#002d5b] tracking-tighter uppercase">
          PERFORMANCE <span className="text-[#ff4c00]">DASHBOARD</span>
        </h1>
        <div className="w-24 h-1.5 bg-[#ff4c00] mx-auto rounded-full"></div>
        <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto font-medium">
          Monitor real-time driver feedback and sentiment analysis logs with our advanced audit trail.
        </p>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap justify-center items-center gap-3 animate-fade-in" style={{ animationDelay: '100ms' }}>
        {[
          { label: 'TODAY', value: 1 },
          { label: 'LAST 7 DAYS', value: 7 },
          { label: 'LAST 30 DAYS', value: 30 },
        ].map((range) => (
          <button
            key={range.value}
            onClick={() => setDateRange(range.value)}
            className={`px-6 py-2 rounded-full text-[11px] font-black tracking-widest transition-all duration-300 border-2 ${
              dateRange === range.value
                ? 'bg-[#002d5b] text-white border-[#002d5b] shadow-xl shadow-navy/20 scale-105'
                : 'bg-white text-[#002d5b] border-slate-200 hover:border-[#ff4c00] hover:text-[#ff4c00]'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>

      {/* KPI Cards pivoting to white/professional */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Feedbacks</div>
            <div className="text-4xl font-black text-[#002d5b] group-hover:text-[#ff4c00] transition-colors">{stats.total}</div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl w-fit">
                <span>📝 Logs</span> • <span>Active</span>
            </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Avg Sentiment</div>
            <div className="text-4xl font-black text-[#002d5b] group-hover:text-[#ff4c00] transition-colors">{stats.avgScore}<span className="text-xl">★</span></div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl w-fit">
                <span>⭐ Quality</span> • <span>Rating</span>
            </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Positive Rate</div>
            <div className="text-4xl font-black text-[#002d5b] group-hover:text-[#ff4c00] transition-colors">
                {stats.total > 0 ? Math.round((stats.positive / stats.total) * 100) : 0}%
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl w-fit">
                <span>😊 Health</span> • <span>Score</span>
            </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Attention Req.</div>
            <div className="text-4xl font-black text-[#ff4c00]">{stats.flaggedDrivers}</div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-red-500 bg-red-50 px-3 py-1.5 rounded-xl w-fit">
                <span>⚠️ Alerts</span> • <span>Critical</span>
            </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sentiment Distribution Chart */}
        <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
           <h2 className="text-lg font-black text-[#002d5b] uppercase tracking-tighter mb-8 border-b border-slate-100 pb-4">
            Audience <span className="text-[#ff4c00]">Flow</span>
           </h2>
           <div className="h-64 mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius="65%"
                  outerRadius="90%"
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {sentimentData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
             {sentimentData.map(s => (
                <div key={s.name} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 transition-all cursor-default">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }}></div>
                        <span className="text-xs font-black text-[#002d5b] uppercase tracking-widest">{s.name}</span>
                    </div>
                    <span className="text-xs font-bold text-slate-500">{s.value} logs</span>
                </div>
             ))}
          </div>
        </div>

        {/* Leaderboard Section */}
        <div className="lg:col-span-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <h2 className="text-lg font-black text-[#002d5b] uppercase tracking-tighter border-b border-slate-100 pb-4 flex-grow">
                    Top Potential <span className="text-[#ff4c00]">Drivers</span>
                </h2>
                <div className="flex gap-2 w-full sm:w-auto">
                    <input 
                        type="text" 
                        placeholder="Search fleet..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold text-[#002d5b] focus:ring-2 focus:ring-[#ff4c00] outline-none transition-all w-full sm:w-48 placeholder-slate-400"
                    />
                </div>
            </div>

            <div className="overflow-x-auto -mx-8 px-8 pb-4">
                <table className="w-full min-w-[700px] border-collapse">
                    <thead>
                        <tr className="border-b border-slate-100">
                            <th className="px-4 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Driver Identity</th>
                            <th className="px-4 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Trips</th>
                            <th className="px-4 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Sentiment</th>
                            <th className="px-4 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filteredDrivers.map(driver => (
                            <tr key={driver.id} className="group hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-[#002d5b] text-white flex items-center justify-center font-black text-sm shadow-xl shadow-navy/10 group-hover:scale-110 transition-transform">
                                            {driver.name[0]}
                                        </div>
                                        <div>
                                            <div className="text-sm font-black text-[#002d5b] uppercase tracking-tight">{driver.name}</div>
                                            <div className="text-[10px] font-bold text-slate-400 font-mono tracking-tighter uppercase">{driver.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <span className="text-sm font-black text-[#002d5b]">{driver.totalTrips}</span>
                                </td>
                                <td className="px-4 py-6">
                                    <div className={`px-3 py-1 rounded-lg text-xs font-black inline-block ${
                                        driver.avgScore >= 4.0 ? 'bg-emerald-50 text-emerald-600' :
                                        driver.avgScore >= 2.5 ? 'bg-amber-50 text-amber-600' :
                                        'bg-red-50 text-red-600'
                                    }`}>
                                        {driver.avgScore} ★
                                    </div>
                                </td>
                                <td className="px-4 py-6 text-right">
                                    <Link 
                                        to={`/driver/${driver.id}`}
                                        className="bg-[#ff4c00] text-white px-5 py-2.5 rounded-full text-[10px] font-black tracking-widest hover:bg-[#002d5b] transition-all active:scale-95 inline-block shadow-lg shadow-[#ff4c00]/20"
                                    >
                                        DETAILS →
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {filteredDrivers.length === 0 && (
                <div className="py-20 text-center">
                    <div className="text-4xl mb-4 grayscale opacity-20">🔍</div>
                    <div className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Zero results found in database</div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
