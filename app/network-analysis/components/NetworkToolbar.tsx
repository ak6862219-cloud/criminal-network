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
    bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-gray-300
    focus:outline-none focus:border-gray-500 cursor-pointer
    transition-colors duration-100
  `;

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-800 bg-gray-900/50 flex-wrap shrink-0">
      <div className="flex items-center gap-1.5 text-gray-500 shrink-0">
        <Layers size={12} />
        <span className="text-xxs font-medium">Graph controls</span>
      </div>
      <div className="w-px h-4 bg-gray-800" />

      {/* Color mode */}
      <div className="flex items-center gap-1.5">
        <span className="text-xxs text-gray-400">Color:</span>
        <div className="flex rounded overflow-hidden border border-gray-700">
          {colorModes.map(m => (
            <button
              key={`cmode-${m.value}`}
              onClick={() => onColorMode(m.value)}
              className={`px-2.5 py-1 text-xxs transition-colors duration-100 ${
                colorMode === m.value
                  ? 'bg-amber-500/20 text-amber-400' : 'text-gray-400 hover:bg-gray-800'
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
          className="w-3 h-3 accent-amber-500"
        />
        <span className="text-xxs text-gray-400">Labels</span>
      </label>

      {/* Case filter */}
      <div className="flex items-center gap-1.5">
        <Filter size={11} className="text-gray-500" />
        <select
          className={selectCls}
          value={filterCaseId || 'ALL'}
          onChange={e => onFilterCase(e.target.value === 'ALL' ? null : e.target.value)}
          aria-label="Filter by case"
        >
          <option value="ALL">All cases</option>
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
          className="flex items-center gap-1 px-2 py-1 rounded text-xxs text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 transition-colors duration-100"
        >
          <RotateCcw size={10} />
          Reset
        </button>
      )}
    </div>
  );
}