'use client';

import React from 'react';
import { FileText, AlertCircle, CheckCircle, Clock, Users, GitBranch, Shield, MapPin } from 'lucide-react';
import { getStats } from '@/lib/demoData';
import type { CaseStatus } from '@/lib/demoData';
import Icon from '@/components/ui/AppIcon';


interface GISKPICardsProps {
  activeFilter: string | null;
  onFilterChange: (filter: string | null) => void;
}

export default function GISKPICards({ activeFilter, onFilterChange }: GISKPICardsProps) {
  const stats = getStats();

  const cards = [
    {
      id: 'kpi-total',
      label: 'Total cases',
      value: stats.totalCases,
      icon: FileText,
      filterKey: null,
      color: 'text-gray-300',
      border: 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: null,
    },
    {
      id: 'kpi-active',
      label: 'Active cases',
      value: stats.activeCases,
      icon: AlertCircle,
      filterKey: 'ACTIVE' as CaseStatus,
      color: 'text-red-400',
      border: activeFilter === 'ACTIVE' ? 'border-red-500/40' : 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: '+2 this week',
    },
    {
      id: 'kpi-solved',
      label: 'Solved cases',
      value: stats.solvedCases,
      icon: CheckCircle,
      filterKey: 'SOLVED' as CaseStatus,
      color: 'text-green-400',
      border: activeFilter === 'SOLVED' ? 'border-green-500/40' : 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: null,
    },
    {
      id: 'kpi-pending',
      label: 'Pending cases',
      value: stats.pendingCases,
      icon: Clock,
      filterKey: 'PENDING' as CaseStatus,
      color: 'text-amber-400',
      border: activeFilter === 'PENDING' ? 'border-amber-500/40' : 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: null,
    },
    {
      id: 'kpi-persons',
      label: 'Persons of interest',
      value: stats.personsOfInterest,
      icon: Users,
      filterKey: 'PERSONS',
      color: 'text-sky-400',
      border: activeFilter === 'PERSONS' ? 'border-sky-500/40' : 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: null,
    },
    {
      id: 'kpi-relationships',
      label: 'Total relationships',
      value: stats.totalRelationships,
      icon: GitBranch,
      filterKey: null,
      color: 'text-gray-400',
      border: 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: null,
    },
    {
      id: 'kpi-evidence',
      label: 'Evidence records',
      value: stats.evidenceRecords,
      icon: Shield,
      filterKey: null,
      color: 'text-gray-300',
      border: 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: null,
    },
    {
      id: 'kpi-geo',
      label: 'Geospatial events',
      value: stats.geospatialEvents,
      icon: MapPin,
      filterKey: 'GEO',
      color: 'text-amber-400',
      border: activeFilter === 'GEO' ? 'border-amber-500/40' : 'border-gray-800',
      bg: 'bg-gray-900/50',
      trend: `+${Math.floor(stats.geospatialEvents * 0.15)} today`,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2 px-4 pt-3 pb-2">
      {cards.map(card => {
        const Icon = card.icon;
        const isActive = activeFilter === card.filterKey;
        const clickable = card.filterKey !== null;
        return (
          <button
            key={card.id}
            onClick={() => clickable ? onFilterChange(isActive ? null : card.filterKey) : undefined}
            disabled={!clickable}
            className={`
              flex flex-col gap-1 p-3 text-left transition-colors duration-100 rounded-md
              ${card.border} border
              ${isActive ? 'ring-1 ring-current' : ''}
              ${clickable ? 'cursor-pointer hover:bg-gray-800/50 active:bg-gray-800' : 'cursor-default'}
              ${card.bg}
            `}
          >
            <div className="flex items-center justify-between">
              <Icon size={14} className={card.color} />
              {card.trend && (
                <span className="text-xxs text-green-400">↑</span>
              )}
            </div>
            <div className={`text-xl font-semibold tabular-nums ${card.color}`}>
              {card.value.toLocaleString('en-IN')}
            </div>
            <div className="text-xxs text-gray-500 leading-tight">
              {card.label}
            </div>
            {card.trend && (
              <div className="text-xxs text-gray-500">{card.trend}</div>
            )}
            {clickable && (
              <div className={`text-xxs mt-0.5 ${isActive ? 'text-amber-400' : 'text-gray-600'}`}>
                {isActive ? 'Filter active' : 'Click to filter'}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}