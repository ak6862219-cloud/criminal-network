'use client';

import React from 'react';
import { Filter, X } from 'lucide-react';
import type { CaseStatus, EventType, EntityType } from '@/lib/demoData';

export interface GISFilterState {
  status: CaseStatus | 'ALL';
  eventType: EventType | 'ALL';
  entityType: EntityType | 'ALL';
  timeRange: '24h' | '7d' | '30d' | 'ALL';
  showHotspots: boolean;
  showMovement: boolean;
  selectedPerson?: string;
}

interface GISFiltersProps {
  filters: GISFilterState;
  onChange: (f: GISFilterState) => void;
}

const statusOptions = [
  { value: 'ALL', label: 'All Status' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'SOLVED', label: 'Solved' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'UNDER_INVESTIGATION', label: 'Under Investigation' },
];

const eventOptions = [
  { value: 'ALL', label: 'All Events' },
  { value: 'CASE', label: 'Case' },
  { value: 'CCTV', label: 'CCTV' },
  { value: 'CDR', label: 'CDR / Tower' },
  { value: 'SOCIAL', label: 'Social Media' },
  { value: 'FINANCIAL', label: 'Financial' },
  { value: 'EVIDENCE', label: 'Other Evidence' },
];

const entityOptions = [
  { value: 'ALL', label: 'All Entities' },
  { value: 'PERSON', label: 'Person' },
  { value: 'PHONE', label: 'Phone / Device' },
  { value: 'BANK_ACCOUNT', label: 'Bank Account' },
  { value: 'LOCATION', label: 'Location' },
];

const timeOptions = [
  { value: 'ALL', label: 'All Time' },
  { value: '24h', label: 'Last 24h' },
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
];

export default function GISFilters({ filters, onChange }: GISFiltersProps) {
  const hasActiveFilters =
    filters.status !== 'ALL' ||
    filters.eventType !== 'ALL' ||
    filters.entityType !== 'ALL' ||
    filters.timeRange !== 'ALL';

  const selectCls = `
    bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-gray-300
    focus:outline-none focus:border-gray-500 cursor-pointer
    transition-colors duration-100
  `;

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-800 bg-gray-900/50 flex-wrap">
      <div className="flex items-center gap-1.5 text-gray-500 shrink-0">
        <Filter size={12} />
        <span className="text-xxs font-medium">Filters</span>
      </div>
      <div className="w-px h-4 bg-gray-800" />

      <select
        className={selectCls}
        value={filters.status}
        onChange={e => onChange({ ...filters, status: e.target.value as GISFilterState['status'] })}
        aria-label="Filter by status"
      >
        {statusOptions.map(o => (
          <option key={`status-${o.value}`} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        className={selectCls}
        value={filters.eventType}
        onChange={e => onChange({ ...filters, eventType: e.target.value as GISFilterState['eventType'] })}
        aria-label="Filter by event type"
      >
        {eventOptions.map(o => (
          <option key={`event-${o.value}`} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        className={selectCls}
        value={filters.entityType}
        onChange={e => onChange({ ...filters, entityType: e.target.value as GISFilterState['entityType'] })}
        aria-label="Filter by entity type"
      >
        {entityOptions.map(o => (
          <option key={`entity-${o.value}`} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        className={selectCls}
        value={filters.timeRange}
        onChange={e => onChange({ ...filters, timeRange: e.target.value as GISFilterState['timeRange'] })}
        aria-label="Filter by time range"
      >
        {timeOptions.map(o => (
          <option key={`time-${o.value}`} value={o.value}>{o.label}</option>
        ))}
      </select>

      <div className="w-px h-4 bg-gray-800" />

      <label className="flex items-center gap-1.5 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.showHotspots}
          onChange={e => onChange({ ...filters, showHotspots: e.target.checked })}
          className="w-3 h-3 accent-amber-500"
        />
        <span className="text-xxs text-gray-400">Hotspots</span>
      </label>

      <label className="flex items-center gap-1.5 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.showMovement}
          onChange={e => onChange({ ...filters, showMovement: e.target.checked })}
          className="w-3 h-3 accent-sky-500"
        />
        <span className="text-xxs text-gray-400">Movement trails</span>
      </label>

      {hasActiveFilters && (
        <button
          onClick={() => onChange({ status: 'ALL', eventType: 'ALL', entityType: 'ALL', timeRange: 'ALL', showHotspots: true, showMovement: false })}
          className="flex items-center gap-1 px-2 py-1 rounded text-xxs text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 transition-colors duration-100 ml-auto"
        >
          <X size={10} />
          Clear
        </button>
      )}
    </div>
  );
}