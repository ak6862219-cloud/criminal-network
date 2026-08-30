'use client';

import React from 'react';
import Link from 'next/link';
import { X, User, Phone, CreditCard, Cpu, MapPin, ExternalLink, AlertTriangle, Zap } from 'lucide-react';
import type { NetworkNode } from '@/lib/demoData';
import { NETWORK_EDGES, PERSONS, CASES } from '@/lib/demoData';
import { RiskBadge } from '@/components/ui/StatusBadge';
import { CaseStatusBadge } from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/AppIcon';


interface NetworkEntitySidebarProps {
  node: NetworkNode | null;
  onClose: () => void;
}

const EntityIcon: Record<string, React.ElementType> = {
  PERSON: User,
  PHONE: Phone,
  BANK_ACCOUNT: CreditCard,
  DEVICE: Cpu,
  LOCATION: MapPin,
};

export default function NetworkEntitySidebar({ node, onClose }: NetworkEntitySidebarProps) {
  if (!node) return null;

  const Icon = EntityIcon[node.type] || User;

  const connectedEdges = NETWORK_EDGES.filter(
    e => e.source === node.id || e.target === node.id
  );

  const correlatedEdges = connectedEdges.filter(e => e.isCorrelated);

  const personData = node.type === 'PERSON'
    ? PERSONS.find(p => p.id === node.id)
    : null;

  const relatedCases = CASES.filter(c => node.caseIds.includes(c.id));

  return (
    <div className="intelligence-panel w-72 xl:w-80 flex flex-col h-full animate-slide-in-right border-l border-border">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Icon size={14} className="text-primary" />
          <span className="text-xs font-semibold tracking-wider text-foreground">ENTITY PROFILE</span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150"
          aria-label="Close entity sidebar"
        >
          <X size={12} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {/* Identity */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Icon size={18} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">{node.label}</p>
            <p className="text-xxs font-mono text-muted-foreground">{node.type}</p>
            <p className="text-xxs font-mono text-muted-foreground">{node.id.toUpperCase()}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge risk={node.riskLevel} />
          {node.betweennessCentrality > 0.6 && (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-warning/10 border border-warning/30">
              <Zap size={9} className="text-warning" />
              <span className="text-xxs font-mono text-warning">BROKER</span>
            </div>
          )}
        </div>

        {/* Person-specific data */}
        {personData && (
          <div className="space-y-2 border-t border-border pt-3">
            <p className="text-xxs font-semibold tracking-wider text-muted-foreground">PERSON DETAILS</p>
            <div className="grid grid-cols-2 gap-2 text-xxs">
              <div>
                <p className="text-muted-foreground">Age</p>
                <p className="text-foreground font-mono">{personData.age}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Alias</p>
                <p className="text-foreground font-mono">{personData.alias.join(', ') || '—'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-muted-foreground">Last Seen</p>
                <p className="text-foreground font-mono">{personData.lastSeen}</p>
              </div>
              <div className="col-span-2">
                <p className="text-muted-foreground">Last Location</p>
                <p className="text-foreground font-mono">{personData.lastLocation}</p>
              </div>
            </div>
          </div>
        )}

        {/* Centrality */}
        <div className="space-y-2 border-t border-border pt-3">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">ANALYTICS SCORES</p>
          <div className="space-y-2">
            {[
              { label: 'Degree Centrality', value: node.degreeCentrality, color: 'bg-primary' },
              { label: 'Betweenness', value: node.betweennessCentrality, color: 'bg-accent' },
            ].map(m => (
              <div key={`score-${m.label}`}>
                <div className="flex justify-between mb-1">
                  <span className="text-xxs text-muted-foreground">{m.label}</span>
                  <span className="text-xxs font-mono text-foreground tabular-nums">{m.value.toFixed(3)}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${m.color}`} style={{ width: `${m.value * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: node.communityId === 'comm-A' ? '#f59e0b' : node.communityId === 'comm-B' ? '#06b6d4' : node.communityId === 'comm-C' ? '#ef4444' : '#22c55e' }} />
            <span className="text-xxs font-mono text-muted-foreground">Community: <span className="text-foreground">{node.communityId.toUpperCase()}</span></span>
          </div>
        </div>

        {/* Connections */}
        <div className="space-y-2 border-t border-border pt-3">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">
            CONNECTIONS ({connectedEdges.length})
          </p>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {connectedEdges.map(edge => {
              const otherId = edge.source === node.id ? edge.target : edge.source;
              const other = NETWORK_EDGES.find(e => e.source === otherId || e.target === otherId);
              return (
                <div key={`conn-${edge.id}`} className={`flex items-center gap-2 px-2 py-1.5 rounded border ${edge.isCorrelated ? 'correlated-badge' : 'bg-secondary/40 border-border'}`}>
                  <div className="flex-1 min-w-0">
                    <p className="text-xxs text-foreground truncate font-mono">{otherId.toUpperCase()}</p>
                    <p className="text-xxs text-muted-foreground">{edge.relationshipType.replace(/_/g, ' ')}</p>
                  </div>
                  {edge.isCorrelated && (
                    <AlertTriangle size={9} className="text-warning shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Correlated evidence */}
        {correlatedEdges.length > 0 && (
          <div className="space-y-2 border-t border-border pt-3">
            <div className="flex items-center gap-2">
              <AlertTriangle size={11} className="text-warning" />
              <p className="text-xxs font-semibold tracking-wider text-warning">
                CORRELATED EVIDENCE ({correlatedEdges.length})
              </p>
            </div>
            <div className="px-2 py-1.5 rounded bg-warning/5 border border-warning/20">
              <p className="text-xxs text-muted-foreground leading-relaxed">
                Analytical correlation detected across evidence sources. Labelled as analytical signal — not proof of criminal activity.
              </p>
            </div>
          </div>
        )}

        {/* Related cases */}
        <div className="space-y-2 border-t border-border pt-3">
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">
            RELATED CASES ({relatedCases.length})
          </p>
          {relatedCases.map(c => (
            <div key={`case-${c.id}`} className="flex items-center justify-between gap-2 px-2 py-1.5 rounded bg-secondary/40 border border-border">
              <div className="min-w-0">
                <p className="text-xxs font-mono text-primary">{c.id.toUpperCase()}</p>
                <p className="text-xxs text-foreground truncate">{c.title}</p>
              </div>
              <CaseStatusBadge status={c.status} />
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 py-3 border-t border-border shrink-0 space-y-2">
        <Link
          href={`/case-entity-detail?entityId=${node.id}`}
          className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded bg-primary/10 border border-primary/30 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors duration-150"
        >
          <ExternalLink size={12} />
          Open Full Entity Profile
        </Link>
      </div>
    </div>
  );
}