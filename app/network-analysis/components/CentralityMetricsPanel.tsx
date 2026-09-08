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
        <div className="border border-gray-800 rounded-md p-3 space-y-3 animate-fade-in-up bg-gray-900/50">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xxs text-gray-500">Selected entity</p>
              <p className="text-sm font-medium text-white mt-0.5">{selectedNode.label}</p>
              <p className="text-xxs text-gray-400">{selectedNode.type}</p>
            </div>
            <RiskBadge risk={selectedNode.riskLevel} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Degree', value: selectedNode.degreeCentrality.toFixed(2), icon: GitBranch, color: 'text-amber-400' },
              { label: 'Betweenness', value: selectedNode.betweennessCentrality.toFixed(2), icon: TrendingUp, color: 'text-sky-400' },
            ].map(m => (
              <div key={`metric-${m.label}`} className="bg-gray-800/50 rounded p-2">
                <div className="flex items-center gap-1 mb-1">
                  <m.icon size={10} className={m.color} />
                  <span className="text-xxs text-gray-500">{m.label}</span>
                </div>
                <span className={`text-lg font-semibold tabular-nums ${m.color}`}>{m.value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full shrink-0" style={{ background: selectedNode.communityId === 'comm-A' ? '#d97706' : selectedNode.communityId === 'comm-B' ? '#0ea5e9' : selectedNode.communityId === 'comm-C' ? '#dc2626' : '#16a34a' }} />
            <span className="text-xxs text-gray-400">Community: <span className="text-gray-300">{selectedNode.communityId.toUpperCase()}</span></span>
          </div>
          {selectedNode.betweennessCentrality > 0.6 && (
            <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-amber-500/10 border border-amber-500/30">
              <Zap size={11} className="text-amber-400 shrink-0" />
              <span className="text-xxs text-amber-400">Structural broker — High bridging role</span>
            </div>
          )}
        </div>
      ) : (
        <div className="border border-gray-800 rounded-md p-3 text-center bg-gray-900/50">
          <GitBranch size={20} className="text-gray-700 mx-auto mb-2" />
          <p className="text-xxs text-gray-500">Click a node to view centrality metrics</p>
        </div>
      )}

      {/* Top by Degree */}
      <div className="border border-gray-800 rounded-md p-3 space-y-2 bg-gray-900/50">
        <div className="flex items-center gap-2 mb-1">
          <GitBranch size={12} className="text-amber-400" />
          <p className="text-xxs font-medium text-gray-500">Top — Degree centrality</p>
        </div>
        {topByDegree.map((node, i) => (
          <div key={`deg-${node.id}`} className="flex items-center gap-2">
            <span className="text-xxs text-gray-500 w-3 tabular-nums">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-300 truncate">{node.label}</p>
              <div className="w-full bg-gray-800 rounded-full h-1 mt-1">
                <div
                  className="h-1 rounded-full bg-amber-500"
                  style={{ width: `${node.degreeCentrality * 100}%` }}
                />
              </div>
            </div>
            <span className="text-xxs text-amber-400 tabular-nums shrink-0">
              {node.degreeCentrality.toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Top by Betweenness */}
      <div className="border border-gray-800 rounded-md p-3 space-y-2 bg-gray-900/50">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp size={12} className="text-sky-400" />
          <p className="text-xxs font-medium text-gray-500">Top — Betweenness</p>
        </div>
        {topByBetweenness.map((node, i) => (
          <div key={`btw-${node.id}`} className="flex items-center gap-2">
            <span className="text-xxs text-gray-500 w-3 tabular-nums">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-300 truncate">{node.label}</p>
              <div className="w-full bg-gray-800 rounded-full h-1 mt-1">
                <div
                  className="h-1 rounded-full bg-sky-500"
                  style={{ width: `${node.betweennessCentrality * 100}%` }}
                />
              </div>
            </div>
            <span className="text-xxs text-sky-400 tabular-nums shrink-0">
              {node.betweennessCentrality.toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Community legend */}
      <div className="border border-gray-800 rounded-md p-3 space-y-2 bg-gray-900/50">
        <div className="flex items-center gap-2 mb-1">
          <Users size={12} className="text-gray-400" />
          <p className="text-xxs font-medium text-gray-500">Communities detected</p>
        </div>
        {[
          { id: 'comm-A', label: 'Community A', color: '#d97706', members: 3, desc: 'Hawala / Financial' },
          { id: 'comm-B', label: 'Community B', color: '#0ea5e9', members: 3, desc: 'Cybercrime / Laundering' },
          { id: 'comm-C', label: 'Community C', color: '#dc2626', members: 3, desc: 'Narcotics / Smuggling' },
          { id: 'comm-D', label: 'Community D', color: '#16a34a', members: 1, desc: 'Trafficking' },
        ].map(c => (
          <div key={`comm-${c.id}`} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full shrink-0" style={{ background: c.color }} />
            <div className="flex-1 min-w-0">
              <p className="text-xxs text-gray-300">{c.label}</p>
              <p className="text-xxs text-gray-500">{c.desc}</p>
            </div>
            <span className="text-xxs text-gray-500 shrink-0">{c.members} nodes</span>
          </div>
        ))}
      </div>
    </div>
  );
}