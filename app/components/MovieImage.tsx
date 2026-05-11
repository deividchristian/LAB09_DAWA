'use client';

import { useState } from 'react';

export default function MovieImage({ posterUrl, title, className = '' }: { posterUrl: string, title: string, className?: string }) {
  const [hasError, setHasError] = useState(false);

  if (posterUrl === "N/A" || hasError) {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-500 p-4 text-center ${className}`}>
        <span className="text-4xl mb-3">🎬</span>
        <span className="text-sm font-semibold text-slate-400 tracking-wider">SIN PÓSTER</span>
      </div>
    );
  }

  return (
    <img 
      src={posterUrl} 
      alt={title} 
      className={`w-full h-full object-cover ${className}`}
      onError={(e) => {
        setHasError(true);

        e.currentTarget.onerror = null;
        e.currentTarget.src = "https://via.placeholder.com/400x600/1e293b/64748b?text=Sin+Póster";
      }}
    />
  );
}