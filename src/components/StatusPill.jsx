import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Globe } from 'lucide-react';

export default function StatusPill() {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setIstTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(now)
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex flex-wrap max-w-full items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-white/95 dark:bg-[#0d1224]/95 border border-[#e2e8f4] dark:border-[#1e2947] shadow-xs text-xs font-mono text-slate-600 dark:text-slate-400 no-print backdrop-blur-md">
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-300 font-medium whitespace-nowrap">
        <MapPin size={12} className="text-blue-600 dark:text-blue-400 shrink-0" />
        <span className="font-bold text-[#0a0f1f] dark:text-white">Rajkot, India</span>
        <span className="text-slate-300 dark:text-slate-700">•</span>
        <Clock size={12} className="text-slate-400 dark:text-slate-500 shrink-0" />
        <span>{istTime ? `${istTime} IST` : 'IST'}</span>
      </div>

      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200/90 dark:border-blue-500/30 text-blue-800 dark:text-blue-300 font-bold">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-blue-400" />
        </span>
        <span className="text-[11px]">Open to Remote</span>
      </div>

      <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 text-[11px] font-medium">
        <Globe size={12} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
        <span>Global / US / EU Overlap</span>
      </div>
    </div>
  );
}
