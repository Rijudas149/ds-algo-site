import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export const LiveClock: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = now.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const timeStr = now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div
      className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium select-none"
      title={now.toString()}
    >
      <Clock className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400 shrink-0" />
      <span className="hidden xl:inline">{dateStr}</span>
      <span className="hidden xl:inline text-slate-300 dark:text-slate-700">•</span>
      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
        {timeStr}
      </span>
    </div>
  );
};
