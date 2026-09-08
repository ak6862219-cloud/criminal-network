'use client';

import React from 'react';
import Link from 'next/link';
import { X, MapPin, Clock, Database, AlertTriangle, ExternalLink, User, Phone, CreditCard, Cpu } from 'lucide-react';
import type { GeoEvent } from '@/lib/demoData';
import { CaseStatusBadge, RiskBadge } from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/AppIcon';


interface IntelligencePanelProps {
  event: GeoEvent | null;
  onClose: () => void;
}

const eventTypeConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  CASE: { label: 'Case location', color: 'text-red-400', icon: AlertTriangle },
  CCTV: { label: 'CCTV event', color: 'text-sky-400', icon: Cpu },
  CDR: { label: 'CDR / Tower', color: 'text-amber-400', icon: Phone },
  SOCIAL: { label: 'Social media', color: 'text-purple-400', icon: User },
  FINANCIAL: { label: 'Financial activity', color: 'text-green-400', icon: CreditCard },
  EVIDENCE: { label: 'Evidence', color: 'text-amber-400', icon: Database },
};

const entityTypeIcon: Record<string, React.ElementType> = {
  PERSON: User,
  PHONE: Phone,
  BANK_ACCOUNT: CreditCard,
  DEVICE: Cpu,
  LOCATION: MapPin,
};

export default function IntelligencePanel({ event, onClose }: IntelligencePanelProps) {
  if (!event) {
    return (
      <div className="intelligence-panel absolute inset-0 z-20 md:relative w-full md:w-72 xl:w-80 flex flex-col h-full bg-background md:bg-transparent pointer-events-none md:pointer-events-auto opacity-0 md:opacity-100">
        <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-400">
            Intelligence panel
          </span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4">
          <MapPin size={28} className="text-gray-700" />
          <p className="text-xs text-gray-500 text-center leading-relaxed">
            Click any map marker to view intelligence details
          </p>
          <div className="w-full border-t border-gray-800 pt-3 space-y-2">
            <p className="text-xxs font-medium text-gray-500">Layer legend</p>
            {Object.entries(eventTypeConfig).map(([key, cfg]) => {
              const Icon = cfg.icon;
              return (
                <div key={`legend-${key}`} className="flex items-center gap-2">
                  <Icon size={11} className={cfg.color} />
                  <span className="text-xxs text-gray-400">{cfg.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const typeConfig = (eventTypeConfig[event.type as keyof typeof eventTypeConfig] ?? eventTypeConfig.EVIDENCE) as {
    label: string;
    color: string;
    icon: React.ElementType;
  };
  const TypeIcon = typeConfig.icon;
  const EntityIcon = (entityTypeIcon[event.entityType as keyof typeof entityTypeIcon] ?? User) as React.ElementType;

  return (
    <div className="intelligence-panel absolute inset-0 z-20 md:relative w-full md:w-72 xl:w-80 flex flex-col h-full animate-slide-in-right bg-background">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <TypeIcon size={13} className={typeConfig?.color} />
          <span className={`text-xs font-medium ${typeConfig?.color}`}>
            {typeConfig?.label}
          </span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 transition-colors duration-100"
          aria-label="Close intelligence panel"
        >
          <X size={12} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {/* Case info */}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xxs text-gray-500">Case ID</p>
              <p className="text-xs font-medium text-white">{event.caseId.toUpperCase()}</p>
            </div>
            <CaseStatusBadge status={event.status} />
          </div>
          <div>
            <p className="text-xxs text-gray-500">Case title</p>
            <p className="text-xs text-gray-300 leading-relaxed mt-0.5">{event.caseTitle}</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-3 space-y-2">
          <p className="text-xxs font-medium text-gray-500">Entity</p>
          <div className="flex items-center gap-2 px-2.5 py-2 rounded bg-gray-800/50 border border-gray-800">
            <EntityIcon size={13} className="text-sky-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">{event.entityName}</p>
              <p className="text-xxs text-gray-500">{event.entityType}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-3 space-y-2.5">
          <p className="text-xxs font-medium text-gray-500">Intelligence details</p>
          <p className="text-xs text-gray-300 leading-relaxed">{event.description}</p>

          <div className="flex items-center gap-2">
            <Clock size={11} className="text-gray-500 shrink-0" />
            <span className="text-xxs text-gray-400">{event.timestamp}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={11} className="text-gray-500 shrink-0" />
            <span className="text-xxs text-gray-400">
              {event.district}, {event.state}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={11} className="text-gray-500 shrink-0" />
            <span className="text-xxs text-gray-400 tabular-nums">
              {event.lat.toFixed(4)}°N, {event.lng.toFixed(4)}°E
            </span>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-3 space-y-2">
          <p className="text-xxs font-medium text-gray-500">Risk signal</p>
          <RiskBadge risk={event.riskLevel} />
        </div>

        <div className="border-t border-gray-800 pt-3 space-y-1.5">
          <p className="text-xxs font-medium text-gray-500">Evidence source</p>
          <div className="flex items-start gap-2">
            <Database size={11} className="text-gray-500 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xxs text-gray-300 break-all">{event.evidenceSource}</p>
              <p className="text-xxs text-gray-500 mt-0.5 break-all">{event.sourceFile}</p>
            </div>
          </div>
        </div>

        {/* Explainability Panel */}
        <div className="border-t border-gray-800 pt-3 space-y-2 pb-2">
          <p className="text-xxs font-medium text-gray-500">Why is this flagged?</p>
          <div className="rounded border border-amber-500/20 bg-amber-500/5 p-3 flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <span className="text-xs font-medium text-amber-400">AI Risk Assessment</span>
              <span className="text-xxs font-medium text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                Score: {Math.floor(Math.random() * 20 + 80)}%
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Anomaly detected via <span className="text-gray-300">statistical burst count</span>. 
              Entity matches known patterns with <span className="text-gray-300">0.82 betweenness</span> centrality across 14 calls.
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="text-xxs text-gray-400">Source reliability: High</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action footer */}
      <div className="px-4 py-3 border-t border-gray-800 shrink-0 space-y-2">
        <Link
          href={`/case-entity-detail?caseId=${event.caseId}`}
          className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium hover:bg-amber-500/20 transition-colors duration-100"
        >
          <ExternalLink size={12} />
          Open case detail
        </Link>
        <Link
          href={`/case-entity-detail?entityId=${event.entityId}`}
          className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-gray-300 text-xs font-medium hover:bg-gray-700 transition-colors duration-100"
        >
          <User size={12} />
          View entity profile
        </Link>
      </div>
    </div>
  );
}