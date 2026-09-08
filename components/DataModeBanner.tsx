import React from 'react';
import { ShieldCheck, Database, Clock, Lock } from 'lucide-react';
import { DATA_MODE } from '@/lib/demoData';

export default function DataModeBanner() {
  return (
    <div className="shrink-0 flex items-center gap-4 px-4 py-1.5 h-8 bg-gray-900 border-b border-gray-800 text-gray-400">
      <div className="flex items-center gap-1.5">
        <ShieldCheck size={12} className="text-green-500 shrink-0" />
        <span className="text-xxs font-medium text-green-500">
          Secure environment
        </span>
      </div>
      <div className="w-px h-3 bg-gray-800" />
      <div className="flex items-center gap-1.5">
        <Database size={12} className="shrink-0" />
        <span className="text-xxs">
          Source: Node-Alpha
        </span>
      </div>
      <div className="w-px h-3 bg-gray-800" />
      <div className="flex items-center gap-1.5">
        <Clock size={12} className="shrink-0" />
        <span className="text-xxs">
          Last sync: {DATA_MODE?.lastUpdated}
        </span>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Lock size={12} className="text-sky-500 shrink-0" />
        <span className="text-xxs text-sky-500">Zero-trust active</span>
      </div>
    </div>
  );
}