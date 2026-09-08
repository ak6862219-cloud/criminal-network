'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import type { NetworkNode } from '@/lib/demoData';
import CentralityMetricsPanel from './CentralityMetricsPanel';
import NetworkEntitySidebar from './NetworkEntitySidebar';
import NetworkToolbar from './NetworkToolbar';
import CorrelatedEvidencePanel from './CorrelatedEvidencePanel';
import { NETWORK_NODES, NETWORK_EDGES } from '@/lib/demoData';

const NetworkGraph = dynamic(() => import('./NetworkGraph'), { ssr: false });

export default function NetworkAnalysisScreen() {
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [colorMode, setColorMode] = useState<'type' | 'community' | 'risk'>('type');
  const [showLabels, setShowLabels] = useState(true);
  const [filterCaseId, setFilterCaseId] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800 shrink-0">
        <div>
          <h1 className="text-base font-semibold text-white">Network Analysis</h1>
          <p className="text-xxs text-gray-500 mt-0.5">
            Criminal network topology — {NETWORK_NODES.length} nodes · {NETWORK_EDGES.length} edges
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-xxs text-gray-400">Structural brokers: 2</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-xxs text-gray-400">Communities: 4</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <NetworkToolbar
        colorMode={colorMode}
        onColorMode={setColorMode}
        showLabels={showLabels}
        onShowLabels={setShowLabels}
        filterCaseId={filterCaseId}
        onFilterCase={setFilterCaseId}
      />

      {/* Main content */}
      <div className="flex flex-1 min-h-0 relative">
        {/* Left metrics panel */}
        <div className="hidden md:flex w-56 xl:w-64 border-r border-gray-800 flex-col overflow-hidden shrink-0">
          <div className="px-3 py-2 border-b border-gray-800">
            <p className="text-xxs font-medium text-gray-500">Centrality metrics</p>
          </div>
          <div className="flex-1 overflow-hidden">
            <CentralityMetricsPanel selectedNode={selectedNode} />
          </div>
        </div>

        {/* Graph canvas */}
        <div className="flex-1 flex flex-col min-w-0 relative">
          <div className="flex-1 min-h-0">
            <NetworkGraph
              selectedNodeId={selectedNode?.id || null}
              onNodeSelect={setSelectedNode}
              colorMode={colorMode}
              showLabels={showLabels}
              filterCaseId={filterCaseId}
            />
          </div>
          {/* Bottom correlated evidence strip */}
          <div className="shrink-0 border-t border-gray-800">
            <CorrelatedEvidencePanel />
          </div>
        </div>

        {/* Right entity sidebar */}
        {selectedNode && (
          <div className="absolute inset-y-0 right-0 z-20 w-full md:w-72 xl:w-80 md:relative bg-background border-l border-gray-800 overflow-hidden">
            <NetworkEntitySidebar
              node={selectedNode}
              onClose={() => setSelectedNode(null)}
            />
          </div>
        )}
      </div>

      {/* Node type legend */}
      <div className="shrink-0 flex items-center gap-4 px-4 py-2 border-t border-gray-800 bg-gray-900/30 flex-wrap">
        {[
          { type: 'PERSON', color: '#d97706', label: 'Person' },
          { type: 'PHONE', color: '#0ea5e9', label: 'Phone / SIM' },
          { type: 'BANK_ACCOUNT', color: '#16a34a', label: 'Bank Account' },
          { type: 'DEVICE', color: '#8b5cf6', label: 'Device / IMEI' },
          { type: 'LOCATION', color: '#dc2626', label: 'Location' },
        ].map(t => (
          <div key={`legend-node-${t.type}`} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: t.color }} />
            <span className="text-xxs text-gray-400">{t.label}</span>
          </div>
        ))}
        <div className="w-px h-3 bg-gray-800 mx-1" />
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-0.5 bg-amber-500" style={{ borderTop: '1.5px dashed #d97706' }} />
          <span className="text-xxs text-gray-400">Correlated evidence</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full border-2 border-amber-500 bg-transparent" />
          <span className="text-xxs text-gray-400">Structural broker</span>
        </div>
      </div>
    </div>
  );
}