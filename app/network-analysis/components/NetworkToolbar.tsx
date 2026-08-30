'use client';

import React from 'react';
import { Layers, Filter, RotateCcw } from 'lucide-react';
import { CASES } from '@/lib/demoData';

interface NetworkToolbarProps {
  colorMode: 'type' | 'community' | 'risk';
  onColorMode: (m: 'type' | 'community' | 'risk') => void;
  showLabels: boolean;
  onShowLabels: (v: boolean) => void;
  filterCaseId: string | null;
  onFilterCase: (id: string | null) => void;
}

export default function NetworkToolbar({
  colorMode,
  onColorMode,
  showLabels,
  onShowLabels,
  filterCaseId,
  onFilterCase,
}: NetworkToolbarProps) {
  const colorModes: { value: 'type' | 'community' | 'risk'; label: string }[] = [
    { value: 'type', label: 'Entity Type' },
    { value: 'community', label: 'Community' },
    { value: 'risk', label: 'Risk Level' },
  ];

  const selectCls = `
    bg-card border border-border rounded px-2 py-1 text-xs text-foreground
    focus:outline-none focus:border-primary/50 cursor-pointer font-mono
    transition-colors duration-150
  `;

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-card/50 flex-wrap shrink-0">
      <div className="flex items-center gap-1.5 text-muted-foreground shrink-0">
        <Layers size={12} />
        <span className="text-xxs font-semibold tracking-wider">GRAPH CONTROLS</span>
      </div>
      <div className="w-px h-4 bg-border" />

      {/* Color mode */}
      <div className="flex items-center gap-1.5">
        <span className="text-xxs font-mono text-muted-foreground">Color:</span>
        <div className="flex rounded overflow-hidden border border-border">
          {colorModes.map(m => (
            <button
              key={`cmode-${m.value}`}
              onClick={() => onColorMode(m.value)}
              className={`px-2.5 py-1 text-xxs font-mono transition-colors duration-150 ${
                colorMode === m.value
                  ? 'bg-primary/20 text-primary' :'text-muted-foreground hover:bg-secondary'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Labels toggle */}
      <label className="flex items-center gap-1.5 cursor-pointer">
        <input
          type="checkbox"
          checked={showLabels}
          onChange={e => onShowLabels(e.target.checked)}
          className="w-3 h-3 accent-primary"
        />
        <span className="text-xxs font-mono text-muted-foreground">Labels</span>
      </label>

      {/* Case filter */}
      <div className="flex items-center gap-1.5">
        <Filter size={11} className="text-muted-foreground" />
        <select
          className={selectCls}
          value={filterCaseId || 'ALL'}
          onChange={e => onFilterCase(e.target.value === 'ALL' ? null : e.target.value)}
          aria-label="Filter by case"
        >
          <option value="ALL">All Cases</option>
          {CASES.map(c => (
            <option key={`case-filter-${c.id}`} value={c.id}>
              {c.id.toUpperCase()} — {c.title.substring(0, 30)}
            </option>
          ))}
        </select>
      </div>

      {filterCaseId && (
        <button
          onClick={() => onFilterCase(null)}
          className="flex items-center gap-1 px-2 py-1 rounded text-xxs font-mono text-warning border border-warning/30 hover:bg-warning/10 transition-colors duration-150"
        >
          <RotateCcw size={10} />
          RESET
        </button>
      )}
    </div>
  );
}