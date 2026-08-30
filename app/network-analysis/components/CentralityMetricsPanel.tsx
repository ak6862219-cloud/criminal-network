'use client';

import React from 'react';
import { TrendingUp, GitBranch, Users, Zap } from 'lucide-react';
import { NETWORK_NODES } from '@/lib/demoData';
import type { NetworkNode } from '@/lib/demoData';
import { RiskBadge } from '@/components/ui/StatusBadge';

interface CentralityMetricsPanelProps {
  selectedNode: NetworkNode | null;
}

export default function CentralityMetricsPanel({ selectedNode }: CentralityMetricsPanelProps) {
  const topByDegree = [...NETWORK_NODES]
    .sort((a, b) => b.degreeCentrality - a.degreeCentrality)
    .slice(0, 5);

  const topByBetweenness = [...NETWORK_NODES]
    .sort((a, b) => b.betweennessCentrality - a.betweennessCentrality)
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-3 h-full overflow-y-auto px-3 py-3">
      {/* Selected node detail */}
      {selectedNode ? (
        <div className="intel-card border border-primary/20 p-3 space-y-3 animate-fade-in-up">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xxs font-mono tracking-wider text-muted-foreground">SELECTED ENTITY</p>
              <p className="text-sm font-semibold text-foreground mt-0.5">{selectedNode.label}</p>
              <p className="text-xxs text-muted-foreground font-mono">{selectedNode.type}</p>
            </div>
            <RiskBadge risk={selectedNode.riskLevel} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'DEGREE', value: selectedNode.degreeCentrality.toFixed(2), icon: GitBranch, color: 'text-primary' },
              { label: 'BETWEENNESS', value: selectedNode.betweennessCentrality.toFixed(2), icon: TrendingUp, color: 'text-accent' },
            ].map(m => (
              <div key={`metric-${m.label}`} className="bg-secondary/50 rounded p-2">
                <div className="flex items-center gap-1 mb-1">
                  <m.icon size={10} className={m.color} />
                  <span className="text-xxs font-mono text-muted-foreground tracking-wider">{m.label}</span>
                </div>
                <span className={`text-lg font-bold tabular-nums font-mono ${m.color}`}>{m.value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full shrink-0" style={{ background: selectedNode.communityId === 'comm-A' ? '#f59e0b' : selectedNode.communityId === 'comm-B' ? '#06b6d4' : selectedNode.communityId === 'comm-C' ? '#ef4444' : '#22c55e' }} />
            <span className="text-xxs font-mono text-muted-foreground">Community: <span className="text-foreground">{selectedNode.communityId.toUpperCase()}</span></span>
          </div>
          {selectedNode.betweennessCentrality > 0.6 && (
            <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-warning/10 border border-warning/30">
              <Zap size={11} className="text-warning shrink-0" />
              <span className="text-xxs font-mono text-warning">STRUCTURAL BROKER — High bridging role</span>
            </div>
          )}
        </div>
      ) : (
        <div className="intel-card p-3 text-center">
          <GitBranch size={20} className="text-muted-foreground/30 mx-auto mb-2" />
          <p className="text-xxs text-muted-foreground">Click a node to view centrality metrics</p>
        </div>
      )}

      {/* Top by Degree */}
      <div className="intel-card p-3 space-y-2">
        <div className="flex items-center gap-2 mb-1">
          <GitBranch size={12} className="text-primary" />
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">TOP — DEGREE CENTRALITY</p>
        </div>
        {topByDegree.map((node, i) => (
          <div key={`deg-${node.id}`} className="flex items-center gap-2">
            <span className="text-xxs font-mono text-muted-foreground w-3 tabular-nums">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground truncate">{node.label}</p>
              <div className="w-full bg-secondary rounded-full h-1 mt-1">
                <div
                  className="h-1 rounded-full bg-primary"
                  style={{ width: `${node.degreeCentrality * 100}%` }}
                />
              </div>
            </div>
            <span className="text-xxs font-mono text-primary tabular-nums shrink-0">
              {node.degreeCentrality.toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Top by Betweenness */}
      <div className="intel-card p-3 space-y-2">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp size={12} className="text-accent" />
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">TOP — BETWEENNESS</p>
        </div>
        {topByBetweenness.map((node, i) => (
          <div key={`btw-${node.id}`} className="flex items-center gap-2">
            <span className="text-xxs font-mono text-muted-foreground w-3 tabular-nums">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground truncate">{node.label}</p>
              <div className="w-full bg-secondary rounded-full h-1 mt-1">
                <div
                  className="h-1 rounded-full bg-accent"
                  style={{ width: `${node.betweennessCentrality * 100}%` }}
                />
              </div>
            </div>
            <span className="text-xxs font-mono text-accent tabular-nums shrink-0">
              {node.betweennessCentrality.toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Community legend */}
      <div className="intel-card p-3 space-y-2">
        <div className="flex items-center gap-2 mb-1">
          <Users size={12} className="text-muted-foreground" />
          <p className="text-xxs font-semibold tracking-wider text-muted-foreground">COMMUNITIES DETECTED</p>
        </div>
        {[
          { id: 'comm-A', label: 'Community A', color: '#f59e0b', members: 3, desc: 'Hawala / Financial' },
          { id: 'comm-B', label: 'Community B', color: '#06b6d4', members: 3, desc: 'Cybercrime / Laundering' },
          { id: 'comm-C', label: 'Community C', color: '#ef4444', members: 3, desc: 'Narcotics / Smuggling' },
          { id: 'comm-D', label: 'Community D', color: '#22c55e', members: 1, desc: 'Trafficking' },
        ].map(c => (
          <div key={`comm-${c.id}`} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full shrink-0" style={{ background: c.color }} />
            <div className="flex-1 min-w-0">
              <p className="text-xxs text-foreground">{c.label}</p>
              <p className="text-xxs text-muted-foreground">{c.desc}</p>
            </div>
            <span className="text-xxs font-mono text-muted-foreground shrink-0">{c.members} nodes</span>
          </div>
        ))}
      </div>
    </div>
  );
}