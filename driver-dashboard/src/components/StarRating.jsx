import { useState } from 'react';

export default function StarRating({ rating, onRate, size = 'md', readOnly = false }) {
  const [hovered, setHovered] = useState(0);

  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-4xl',
  };

  return (
    <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Performance index">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          className={`transition-all duration-200 ${sizeClasses[size]} ${
            star <= (hovered || rating) ? 'text-[#ff4c00]' : 'text-slate-200'
          } ${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-125 focus:outline-none focus:ring-2 focus:ring-[#002d5b] rounded-lg'}`}
          onMouseEnter={() => !readOnly && setHovered(star)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          onClick={() => !readOnly && onRate?.(star)}
          aria-label={`${star} star rating`}
          aria-checked={star === rating}
          role="radio"
        >
          ★
        </button>
      ))}
      {rating > 0 && (
        <span className="ml-3 text-[10px] font-black text-[#002d5b] bg-slate-100 px-2 py-1 rounded-md tracking-widest uppercase">
          {rating}.0 / 5.0
        </span>
      )}
    </div>
  );
}
