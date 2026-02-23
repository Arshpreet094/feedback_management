export default function SentimentBadge({ sentiment, size = 'sm' }) {
  const config = {
    Positive: { bg: 'bg-[#002d5b]', text: 'text-white', label: 'OPTIMAL', icon: '●' },
    Neutral: { bg: 'bg-slate-200', text: 'text-slate-600', label: 'STABLE', icon: '●' },
    Negative: { bg: 'bg-[#ff4c00]', text: 'text-white', label: 'CRITICAL', icon: '●' },
  };

  const c = config[sentiment] || config.Neutral;
  const sizeClasses = size === 'sm' ? 'text-[9px] px-2.5 py-1' : 'text-[10px] px-3 py-1.5';

  return (
    <span className={`inline-flex items-center gap-2 rounded-full font-black tracking-widest uppercase shadow-sm ${c.bg} ${c.text} ${sizeClasses}`}>
      <span className="text-[6px]">{c.icon}</span>
      {c.label}
    </span>
  );
}
