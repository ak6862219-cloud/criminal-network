'use client';

import React from 'react';
import Link from 'next/link';
import { User, AlertTriangle, TrendingUp, GitBranch } from 'lucide-react';
import type { CaseRecord } from '@/lib/demoData';
import { PERSONS, NETWORK_EDGES, EVIDENCE_RECORDS } from '@/lib/demoData';
import { RiskBadge } from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/AppIcon';


interface CaseOverviewTabProps {
  caseData: CaseRecord;
}

export default function CaseOverviewTab({ caseData }: CaseOverviewTabProps) {
  const casePersons = PERSONS.filter(p => p.caseIds.includes(caseData.id));
  const caseEdges = NETWORK_EDGES.filter(e =>
    casePersons.some(p => e.source === p.id || e.target === p.id)
  );
  const correlatedEvidence = EVIDENCE_RECORDS.filter(
    e => e.caseId === caseData.id && e.isCorrelated
  );

  const analyticsCards = [
    {
      id: 'card-persons',
      label: 'PERSONS OF INTEREST',
      value: casePersons.length,
      icon: User,
      color: 'text-primary',
      border: 'border-primary/20',
    },
    {
      id: 'card-relationships',
      label: 'RELATIONSHIPS',
      value: caseEdges.length,
      icon: GitBranch,
      color: 'text-accent',
      border: 'border-accent/20',
    },
    {
      id: 'card-evidence',
      label: 'EVIDENCE RECORDS',
      value: caseData.evidenceCount,
      icon: TrendingUp,
      color: 'text-success',
      border: 'border-success/20',
    },
    {
      id: 'card-correlated',
      label: 'CORRELATED SIGNALS',
      value: correlatedEvidence.length,
      icon: AlertTriangle,
      color: 'text-warning',
      border: 'border-warning/20',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Analytics cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {analyticsCards.map(card => {
          const Icon = card.icon;
          return (
            <div key={card.id} className={`intel-card p-4 border ${card.border}`}>
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className={card.color} />
                <span className="text-xxs font-semibold tracking-wider text-muted-foreground">{card.label}</span>
              </div>
              <p className={`text-3xl font-bold tabular-nums font-mono ${card.color}`}>{card.value}</p>
            </div>
          );
        })}
      </div>

      {/* Persons of Interest */}
      <div className="intel-card border border-border">
        <div className="px-4 py-3 border-b border-border flex items-center gap-2">
          <User size={13} className="text-primary" />
          <p className="text-xs font-semibold tracking-wider text-foreground">PERSONS OF INTEREST</p>
        </div>
        <div className="divide-y divide-border">
          {casePersons.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <User size={24} className="text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">No persons linked to this case</p>
            </div>
          ) : (
            casePersons.map(person => (
              <div key={`poi-${person.id}`} className="px-4 py-3 flex items-center gap-4 hover:bg-secondary/30 transition-colors duration-150">
                <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <User size={14} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{person.name}</p>
                    {person.alias.length > 0 && (
                      <span className="text-xxs font-mono text-muted-foreground">
                        aka {person.alias.join(', ')}
                      </span>
                    )}
                  </div>
                  <p className="text-xxs text-muted-foreground font-mono">{person.id.toUpperCase()} · Age {person.age}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <p className="text-xxs text-muted-foreground">Degree</p>
                    <p className="text-xs font-mono text-primary tabular-nums">{person.degreeCentrality.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xxs text-muted-foreground">Betweenness</p>
                    <p className="text-xs font-mono text-accent tabular-nums">{person.betweennessCentrality.toFixed(2)}</p>
                  </div>
                  <RiskBadge risk={person.riskLevel} />
                  <Link
                    href={`/case-entity-detail?entityId=${person.id}`}
                    className="text-xxs font-mono text-primary hover:underline"
                  >
                    Profile →
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Correlated evidence alert */}
      {correlatedEvidence.length > 0 && (
        <div className="intel-card border border-warning/30 bg-warning/5">
          <div className="px-4 py-3 border-b border-warning/20 flex items-center gap-2">
            <AlertTriangle size={13} className="text-warning" />
            <p className="text-xs font-semibold tracking-wider text-warning">
              CORRELATED EVIDENCE DETECTED — {correlatedEvidence.length} CROSS-SOURCE MATCHES
            </p>
          </div>
          <div className="px-4 py-2">
            <p className="text-xxs text-muted-foreground leading-relaxed py-1">
              These are analytical correlations across multiple evidence sources (CDR, banking, social media). They are investigative signals only — not proof of criminal activity.
            </p>
          </div>
          <div className="divide-y divide-border">
            {correlatedEvidence.map(ev => (
              <div key={`corr-${ev.id}`} className="px-4 py-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={11} className="text-warning shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-foreground">{ev.evidenceId}</p>
                    <p className="text-xs text-foreground mt-0.5 leading-relaxed">{ev.description}</p>
                    {ev.correlationNote && (
                      <p className="text-xxs text-warning/80 mt-1 leading-relaxed">{ev.correlationNote}</p>
                    )}
                    <p className="text-xxs text-muted-foreground font-mono mt-1">{ev.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}