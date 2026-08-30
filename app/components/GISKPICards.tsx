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
      label: 'TOTAL CASES',
      value: stats.totalCases,
      icon: FileText,
      filterKey: null,
      color: 'text-foreground',
      border: 'border-border',
      bg: 'bg-card',
      glow: '',
      trend: null,
    },
    {
      id: 'kpi-active',
      label: 'ACTIVE CASES',
      value: stats.activeCases,
      icon: AlertCircle,
      filterKey: 'ACTIVE' as CaseStatus,
      color: 'text-danger',
      border: activeFilter === 'ACTIVE' ? 'border-danger/50' : 'border-danger/20',
      bg: 'bg-card',
      glow: 'glow-red',
      trend: '+2 this week',
    },
    {
      id: 'kpi-solved',
      label: 'SOLVED CASES',
      value: stats.solvedCases,
      icon: CheckCircle,
      filterKey: 'SOLVED' as CaseStatus,
      color: 'text-success',
      border: activeFilter === 'SOLVED' ? 'border-success/50' : 'border-success/20',
      bg: 'bg-card',
      glow: '',
      trend: null,
    },
    {
      id: 'kpi-pending',
      label: 'PENDING CASES',
      value: stats.pendingCases,
      icon: Clock,
      filterKey: 'PENDING' as CaseStatus,
      color: 'text-warning',
      border: activeFilter === 'PENDING' ? 'border-warning/50' : 'border-warning/20',
      bg: 'bg-card',
      glow: '',
      trend: null,
    },
    {
      id: 'kpi-persons',
      label: 'PERSONS OF INTEREST',
      value: stats.personsOfInterest,
      icon: Users,
      filterKey: 'PERSONS',
      color: 'text-accent',
      border: activeFilter === 'PERSONS' ? 'border-accent/50' : 'border-accent/20',
      bg: 'bg-card',
      glow: 'glow-cyan',
      trend: null,
    },
    {
      id: 'kpi-relationships',
      label: 'TOTAL RELATIONSHIPS',
      value: stats.totalRelationships,
      icon: GitBranch,
      filterKey: null,
      color: 'text-secondary-foreground',
      border: 'border-border',
      bg: 'bg-card',
      glow: '',
      trend: null,
    },
    {
      id: 'kpi-evidence',
      label: 'EVIDENCE RECORDS',
      value: stats.evidenceRecords,
      icon: Shield,
      filterKey: null,
      color: 'text-foreground',
      border: 'border-border',
      bg: 'bg-card',
      glow: '',
      trend: null,
    },
    {
      id: 'kpi-geo',
      label: 'GEOSPATIAL EVENTS',
      value: stats.geospatialEvents,
      icon: MapPin,
      filterKey: 'GEO',
      color: 'text-primary',
      border: activeFilter === 'GEO' ? 'border-primary/50' : 'border-primary/20',
      bg: 'bg-card',
      glow: '',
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
              intel-card flex flex-col gap-1 p-3 text-left transition-all duration-200
              ${card.border}
              ${isActive ? `${card.glow} ring-1 ring-current` : ''}
              ${clickable ? 'cursor-pointer intel-card-hover active:scale-95' : 'cursor-default'}
            `}
          >
            <div className="flex items-center justify-between">
              <Icon size={13} className={card.color} />
              {card.trend && (
                <span className="text-xxs font-mono text-success">↑</span>
              )}
            </div>
            <div className={`text-xl font-bold tabular-nums font-mono ${card.color}`}>
              {card.value.toLocaleString('en-IN')}
            </div>
            <div className="text-xxs font-semibold tracking-wider text-muted-foreground leading-tight">
              {card.label}
            </div>
            {card.trend && (
              <div className="text-xxs text-muted-foreground font-mono">{card.trend}</div>
            )}
            {clickable && (
              <div className={`text-xxs font-mono mt-0.5 ${isActive ? 'text-primary' : 'text-muted-foreground/50'}`}>
                {isActive ? '● FILTER ACTIVE' : '○ CLICK TO FILTER'}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}