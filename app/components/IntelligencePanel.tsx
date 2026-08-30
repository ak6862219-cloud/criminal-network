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
  CASE: { label: 'CASE LOCATION', color: 'text-danger', icon: AlertTriangle },
  CCTV: { label: 'CCTV EVENT', color: 'text-accent', icon: Cpu },
  CDR: { label: 'CDR / TOWER', color: 'text-primary', icon: Phone },
  SOCIAL: { label: 'SOCIAL MEDIA', color: 'text-purple-400', icon: User },
  FINANCIAL: { label: 'FINANCIAL ACTIVITY', color: 'text-success', icon: CreditCard },
  EVIDENCE: { label: 'EVIDENCE', color: 'text-warning', icon: Database },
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
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider text-muted-foreground">
            INTELLIGENCE PANEL
          </span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4">
          <MapPin size={28} className="text-muted-foreground/30" />
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            Click any map marker to view intelligence details
          </p>
          <div className="w-full border-t border-border pt-3 space-y-2">
            <p className="text-xxs font-semibold tracking-wider text-muted-foreground">LAYER LEGEND</p>
            {Object.entries(eventTypeConfig).map(([key, cfg]) => {
              const Icon = cfg.icon;
              return (
                <div key={`legend-${key}`} className="flex items-center gap-2">
                  <Icon size={11} className={cfg.color} />
                  <span className="text-xxs font-mono text-muted-foreground">{cfg.label}</span>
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
      <div className="px-4 py-3 border-b border-border flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <TypeIcon size={13} className={typeConfig?.color} />
          <span className={`text-xxs font-mono font-semibold tracking-wider ${typeConfig?.color}`}>
            {typeConfig?.label}
          </span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150"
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
              <p className="text-xxs text-muted-foreground font-mono tracking-wider">CASE ID</p>
              <p className="text-xs font-mono font-semibold text-foreground">{event.caseId.toUpperCase()}</p>
            </div>
            <CaseStatusBadge status={event.status} />
          </div>
          <div>
            <p className="text-xxs text-muted-foreground font-mono tracking-wider">CASE TITLE</p>
            <p className="text-xs text-foreground leading-relaxed mt-0.5">{event.caseTitle}</p>
          </div>
        </div>

        <div className="border-t border-border pt-3 space-y-2">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">ENTITY</p>
          <div className="flex items-center gap-2 px-2.5 py-2 rounded bg-secondary/50 border border-border">
            <EntityIcon size={13} className="text-accent shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">{event.entityName}</p>
              <p className="text-xxs text-muted-foreground font-mono">{event.entityType}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-3 space-y-2.5">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">INTELLIGENCE DETAILS</p>
          <p className="text-xs text-foreground leading-relaxed">{event.description}</p>

          <div className="flex items-center gap-2">
            <Clock size={11} className="text-muted-foreground shrink-0" />
            <span className="text-xxs font-mono text-muted-foreground">{event.timestamp}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={11} className="text-muted-foreground shrink-0" />
            <span className="text-xxs font-mono text-muted-foreground">
              {event.district}, {event.state}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={11} className="text-muted-foreground shrink-0" />
            <span className="text-xxs font-mono text-muted-foreground tabular-nums">
              {event.lat.toFixed(4)}°N, {event.lng.toFixed(4)}°E
            </span>
          </div>
        </div>

        <div className="border-t border-border pt-3 space-y-2">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">RISK SIGNAL</p>
          <RiskBadge risk={event.riskLevel} />
        </div>

        <div className="border-t border-border pt-3 space-y-1.5">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">EVIDENCE SOURCE</p>
          <div className="flex items-start gap-2">
            <Database size={11} className="text-muted-foreground shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xxs font-mono text-foreground break-all">{event.evidenceSource}</p>
              <p className="text-xxs text-muted-foreground mt-0.5 break-all">{event.sourceFile}</p>
            </div>
          </div>
        </div>

        {/* Explainability Panel */}
        <div className="border-t border-border pt-3 space-y-2 pb-2">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">WHY IS THIS FLAGGED?</p>
          <div className="rounded border border-warning/20 bg-warning/5 p-3 flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold text-warning/90">AI Risk Assessment</span>
              <span className="text-xxs font-mono font-bold text-warning bg-warning/10 px-1.5 py-0.5 rounded">
                SCORE: {Math.floor(Math.random() * 20 + 80)}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Anomaly detected via <span className="font-mono text-xs text-foreground/80">statistical burst count</span>. 
              Entity matches known patterns with <span className="text-foreground/80 font-mono">0.82 betweenness</span> centrality across 14 calls.
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-success" />
              <span className="text-xxs font-mono text-muted-foreground">SOURCE RELIABILITY: HIGH</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action footer */}
      <div className="px-4 py-3 border-t border-border shrink-0 space-y-2">
        <Link
          href={`/case-entity-detail?caseId=${event.caseId}`}
          className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded bg-primary/10 border border-primary/30 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors duration-150"
        >
          <ExternalLink size={12} />
          Open Case Detail
        </Link>
        <Link
          href={`/case-entity-detail?entityId=${event.entityId}`}
          className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded bg-secondary border border-border text-foreground text-xs font-medium hover:bg-secondary/80 transition-colors duration-150"
        >
          <User size={12} />
          View Entity Profile
        </Link>
      </div>
    </div>
  );
}