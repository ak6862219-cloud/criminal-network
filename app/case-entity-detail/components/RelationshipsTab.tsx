'use client';

import React from 'react';
import { GitBranch, ArrowRight, AlertTriangle } from 'lucide-react';
import { NETWORK_EDGES, NETWORK_NODES, PERSONS } from '@/lib/demoData';
import type { CaseRecord } from '@/lib/demoData';

interface RelationshipsTabProps {
  caseData: CaseRecord;
}

const relTypeColors: Record<string, string> = {
  BUSINESS_PARTNER: 'text-primary border-primary/30 bg-primary/10',
  CALLED: 'text-accent border-accent/30 bg-accent/10',
  USES_PHONE: 'text-muted-foreground border-border bg-secondary',
  CONTROLS_ACCOUNT: 'text-success border-success/30 bg-success/10',
  TRANSFERRED_TO: 'text-danger border-danger/30 bg-danger/10',
  ASSOCIATE: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
  USES_DEVICE: 'text-muted-foreground border-border bg-secondary',
  KNOWN_ASSOCIATE: 'text-warning border-warning/30 bg-warning/10',
};

export default function RelationshipsTab({ caseData }: RelationshipsTabProps) {
  const casePersonIds = PERSONS.filter(p => p.caseIds.includes(caseData.id)).map(p => p.id);
  const caseNodeIds = new Set([
    ...casePersonIds,
    ...NETWORK_NODES
      .filter(n => n.caseIds.includes(caseData.id))
      .map(n => n.id),
  ]);

  const edges = NETWORK_EDGES.filter(
    e => caseNodeIds.has(e.source) || caseNodeIds.has(e.target)
  );

  const getNodeLabel = (id: string) => {
    const node = NETWORK_NODES.find(n => n.id === id);
    return node ? node.label : id.toUpperCase();
  };

  const getNodeType = (id: string) => {
    const node = NETWORK_NODES.find(n => n.id === id);
    return node ? node.type : 'UNKNOWN';
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-2">
        <GitBranch size={13} className="text-primary" />
        <p className="text-xs font-semibold tracking-wider text-foreground">
          RELATIONSHIP MAP — {edges.length} CONNECTIONS
        </p>
      </div>

      {edges.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <GitBranch size={28} className="text-muted-foreground/30" />
          <p className="text-xs text-muted-foreground">No relationships found for this case</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
          {edges.map(edge => {
            const relCls = relTypeColors[edge.relationshipType] || 'text-muted-foreground border-border bg-secondary';
            return (
              <div
                key={`rel-${edge.id}`}
                className={`intel-card border p-3 space-y-2 ${edge.isCorrelated ? 'border-warning/30 bg-warning/5' : 'border-border'}`}
              >
                <div className="flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{getNodeLabel(edge.source)}</p>
                    <p className="text-xxs text-muted-foreground font-mono">{getNodeType(edge.source)}</p>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 shrink-0">
                    <span className={`text-xxs font-mono px-2 py-0.5 rounded border ${relCls}`}>
                      {edge.relationshipType.replace(/_/g, ' ')}
                    </span>
                    <ArrowRight size={10} className="text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0 text-right">
                    <p className="text-xs font-semibold text-foreground truncate">{getNodeLabel(edge.target)}</p>
                    <p className="text-xxs text-muted-foreground font-mono">{getNodeType(edge.target)}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-border">
                  <span className="text-xxs font-mono text-muted-foreground truncate">{edge.evidenceSource}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xxs font-mono text-muted-foreground">{edge.timestamp}</span>
                    {edge.isCorrelated && (
                      <div className="flex items-center gap-1">
                        <AlertTriangle size={9} className="text-warning" />
                        <span className="text-xxs font-mono text-warning">CORRELATED</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}