import React from 'react';
import { AlertTriangle, Database, Clock } from 'lucide-react';
import { DATA_MODE } from '@/lib/demoData';

export default function DataModeBanner() {
  return (
    <div className="data-mode-banner shrink-0 flex items-center gap-4 px-4 py-1.5 h-8">
      <div className="flex items-center gap-1.5">
        <AlertTriangle size={11} className="text-warning shrink-0" />
        <span className="text-xxs font-mono font-semibold text-warning tracking-widest">
          DATA MODE: {DATA_MODE?.mode}
        </span>
      </div>
      <div className="w-px h-3 bg-border" />
      <div className="flex items-center gap-1.5">
        <Database size={11} className="text-muted-foreground shrink-0" />
        <span className="text-xxs font-mono text-muted-foreground">
          SOURCE: {DATA_MODE?.source}
        </span>
      </div>
      <div className="w-px h-3 bg-border" />
      <div className="flex items-center gap-1.5">
        <Clock size={11} className="text-muted-foreground shrink-0" />
        <span className="text-xxs font-mono text-muted-foreground">
          LAST UPDATED: {DATA_MODE?.lastUpdated}
        </span>
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
        <span className="text-xxs font-mono text-muted-foreground">SIH 2024 DEMO</span>
      </div>
    </div>
  );
}