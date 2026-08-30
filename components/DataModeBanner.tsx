import React from 'react';
import { ShieldCheck, Database, Clock, Lock } from 'lucide-react';
import { DATA_MODE } from '@/lib/demoData';

export default function DataModeBanner() {
  return (
    <div className="data-mode-banner shrink-0 flex items-center gap-4 px-4 py-1.5 h-8 bg-zinc-950 border-b border-border text-zinc-400">
      <div className="flex items-center gap-1.5">
        <ShieldCheck size={12} className="text-emerald-500 shrink-0" />
        <span className="text-xxs font-mono font-semibold text-emerald-500 tracking-widest uppercase">
          SECURE ENVIRONMENT
        </span>
      </div>
      <div className="w-px h-3 bg-border" />
      <div className="flex items-center gap-1.5">
        <Database size={12} className="shrink-0" />
        <span className="text-xxs font-mono uppercase">
          SOURCE: NODE-ALPHA
        </span>
      </div>
      <div className="w-px h-3 bg-border" />
      <div className="flex items-center gap-1.5">
        <Clock size={12} className="shrink-0" />
        <span className="text-xxs font-mono uppercase">
          LAST SYNC: {DATA_MODE?.lastUpdated}
        </span>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Lock size={12} className="text-blue-400 shrink-0" />
        <span className="text-xxs font-mono text-blue-400 tracking-wider">ZERO-TRUST ACTIVE</span>
      </div>
    </div>
  );
}