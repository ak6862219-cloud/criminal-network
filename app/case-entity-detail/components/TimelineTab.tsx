
'use client';

import React, { useState } from 'react';
import { Phone, CreditCard, MessageSquare, Camera, FileText, AlertTriangle, Clock } from 'lucide-react';
import type { EventType } from '@/lib/demoData';
import { TIMELINE_EVENTS } from '@/lib/demoData';
import Icon from '@/components/ui/AppIcon';


interface TimelineTabProps {
  caseId: string;
}

const eventTypeConfig: Record<EventType, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  CDR: { label: 'CDR', icon: Phone, color: 'text-primary', bg: 'bg-primary/10 border-primary/20' },
  FINANCIAL: { label: 'BANKING', icon: CreditCard, color: 'text-success', bg: 'bg-success/10 border-success/20' },
  SOCIAL: { label: 'SOCIAL', icon: MessageSquare, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
  CCTV: { label: 'CCTV', icon: Camera, color: 'text-accent', bg: 'bg-accent/10 border-accent/20' },
  EVIDENCE: { label: 'EVIDENCE', icon: FileText, color: 'text-muted-foreground', bg: 'bg-secondary border-border' },
  CASE: { label: 'CASE', icon: FileText, color: 'text-warning', bg: 'bg-warning/10 border-warning/20' },
};

const typeFilters: { value: EventType | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'All Sources' },
  { value: 'CDR', label: 'CDR' },
  { value: 'FINANCIAL', label: 'Banking' },
  { value: 'SOCIAL', label: 'Social' },
  { value: 'CCTV', label: 'CCTV' },
  { value: 'EVIDENCE', label: 'Evidence' },
];

export default function TimelineTab({ caseId }: TimelineTabProps) {
  const [typeFilter, setTypeFilter] = useState<EventType | 'ALL'>('ALL');

  const events = TIMELINE_EVENTS
    .filter(e => e.caseId === caseId)
    .filter(e => typeFilter === 'ALL' || e.type === typeFilter)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  return (
    <div className="p-6 space-y-4">
      {/* Filter chips */}
      <div className="flex items-center gap-2 flex-wrap">
        <Clock size={12} className="text-muted-foreground" />
        <span className="text-xxs font-semibold tracking-wider text-muted-foreground mr-1">SOURCE:</span>
        {typeFilters.map(f => (
          <button
            key={`tf-${f.value}`}
            onClick={() => setTypeFilter(f.value)}
            className={`px-2.5 py-1 rounded text-xxs font-mono transition-colors duration-150 border ${
              typeFilter === f.value
                ? 'bg-primary/20 text-primary border-primary/40' :'border-border text-muted-foreground hover:bg-secondary'
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xxs font-mono text-muted-foreground">{events.length} events</span>
      </div>

      {/* Timeline */}
      {events.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <Clock size={28} className="text-muted-foreground/30" />
          <p className="text-xs text-muted-foreground">No timeline events for this filter</p>
        </div>
      ) : (
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-4">
            {events.map((event, idx) => {
              const cfg = eventTypeConfig[event.type] || eventTypeConfig['EVIDENCE'];
              const Icon = cfg.icon;
              return (
                <div key={`tl-${event.id}`} className="flex gap-4 relative animate-fade-in-up" style={{ animationDelay: `${idx * 40}ms` }}>
                  {/* Icon dot */}
                  <div className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 z-10 ${cfg.bg}`}>
                    <Icon size={14} className={cfg.color} />
                  </div>

                  {/* Content */}
                  <div className={`flex-1 intel-card p-3 border ${event.isCorrelated ? 'border-warning/30 bg-warning/5' : 'border-border'}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xxs font-mono font-semibold tracking-wider ${cfg.color}`}>
                            {cfg.label}
                          </span>
                          {event.isCorrelated && (
                            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded correlated-badge">
                              <AlertTriangle size={8} className="text-warning" />
                              <span className="text-xxs font-mono text-warning">CORRELATED</span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-foreground mt-0.5">{event.title}</p>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{event.description}</p>
                        {event.location && (
                          <p className="text-xxs font-mono text-muted-foreground mt-1">📍 {event.location}</p>
                        )}
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <span className="text-xxs font-mono text-muted-foreground">{event.timestamp}</span>
                          <span className="text-xxs font-mono text-muted-foreground">{event.evidenceId}</span>
                        </div>
                        {event.entities.length > 0 && (
                          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                            {event.entities.map(eid => (
                              <span key={`ent-${event.id}-${eid}`} className="text-xxs font-mono px-1.5 py-0.5 rounded bg-secondary border border-border text-muted-foreground">
                                {eid.toUpperCase()}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}