'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import {
  CASES,
  PERSONS,
  GEO_EVENTS,
  EVIDENCE_RECORDS,
  NETWORK_NODES,
  NETWORK_EDGES,
  TIMELINE_EVENTS,
  HOTSPOTS,
  DATA_MODE,
} from '@/lib/demoData';
import {
  Database,
  CheckCircle,
  AlertTriangle,
  Clock,
  FileText,
  Activity,
  BarChart2,
  Layers,
  RefreshCw,
  Eye,
  TrendingUp,
  Shield,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// ─── Derived dataset metrics ──────────────────────────────────────────────────

const IMPORT_TIMESTAMP = '26/08/2026 17:19 IST';
const SOURCE_FILE = 'DEMO_DATA_PHASE1.zip';
const DATA_VERSION = 'v0.8.1';

// Row counts per entity type
const entityCounts = [
  { label: 'Cases', key: 'cases', count: CASES.length, icon: FileText, color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' },
  { label: 'Persons of Interest', key: 'persons', count: PERSONS.length, icon: Eye, color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/20' },
  { label: 'Geo Events', key: 'geo_events', count: GEO_EVENTS.length, icon: Layers, color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
  { label: 'Evidence Records', key: 'evidence', count: EVIDENCE_RECORDS.length, icon: Shield, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
  { label: 'Network Nodes', key: 'nodes', count: NETWORK_NODES.length, icon: Activity, color: 'text-info', bg: 'bg-info/10', border: 'border-info/20' },
  { label: 'Relationships', key: 'edges', count: NETWORK_EDGES.length, icon: TrendingUp, color: 'text-danger', bg: 'bg-danger/10', border: 'border-danger/20' },
  { label: 'Timeline Events', key: 'timeline', count: TIMELINE_EVENTS.length, icon: Clock, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  { label: 'Hotspot Zones', key: 'hotspots', count: HOTSPOTS.length, icon: BarChart2, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
];

// Source file traceability
const sourceFiles = [
  { file: 'DEMO_DATA_PHASE1/FIR/', records: CASES.length, category: 'FIR / Cases', status: 'INGESTED' },
  { file: 'DEMO_DATA_PHASE1/CDR/', records: GEO_EVENTS.filter(e => e.type === 'CDR').length, category: 'CDR', status: 'INGESTED' },
  { file: 'DEMO_DATA_PHASE1/BANKING/', records: GEO_EVENTS.filter(e => e.type === 'FINANCIAL').length, category: 'Banking', status: 'INGESTED' },
  { file: 'DEMO_DATA_PHASE1/CCTV/', records: GEO_EVENTS.filter(e => e.type === 'CCTV').length, category: 'CCTV', status: 'INGESTED' },
  { file: 'DEMO_DATA_PHASE1/SOCIAL/', records: GEO_EVENTS.filter(e => e.type === 'SOCIAL').length, category: 'Social Media', status: 'INGESTED' },
  { file: 'DEMO_DATA_PHASE1/PERSONS/', records: PERSONS.length, category: 'Persons', status: 'INGESTED' },
  { file: 'DEMO_DATA_PHASE1/EVIDENCE/', records: EVIDENCE_RECORDS.length, category: 'Evidence', status: 'INGESTED' },
  { file: 'DEMO_DATA_PHASE1/NETWORK/', records: NETWORK_EDGES.length, category: 'Relationships', status: 'INGESTED' },
];

// Evidence category completeness
const evidenceCategories = [
  {
    category: 'CDR',
    label: 'Call Detail Records',
    total: GEO_EVENTS.filter(e => e.type === 'CDR').length + TIMELINE_EVENTS.filter(e => e.type === 'CDR').length,
    withSourceFile: GEO_EVENTS.filter(e => e.type === 'CDR' && e.sourceFile).length,
    withEvidenceId: EVIDENCE_RECORDS.filter(e => e.type === 'CDR' && e.evidenceId).length,
    withTimestamp: GEO_EVENTS.filter(e => e.type === 'CDR' && e.timestamp).length,
    color: 'text-accent',
    barColor: 'bg-accent',
  },
  {
    category: 'BANKING',
    label: 'Banking / Financial',
    total: GEO_EVENTS.filter(e => e.type === 'FINANCIAL').length + EVIDENCE_RECORDS.filter(e => e.type === 'FINANCIAL').length,
    withSourceFile: GEO_EVENTS.filter(e => e.type === 'FINANCIAL' && e.sourceFile).length,
    withEvidenceId: EVIDENCE_RECORDS.filter(e => e.type === 'FINANCIAL' && e.evidenceId).length,
    withTimestamp: GEO_EVENTS.filter(e => e.type === 'FINANCIAL' && e.timestamp).length,
    color: 'text-success',
    barColor: 'bg-success',
  },
  {
    category: 'CCTV',
    label: 'CCTV Events',
    total: GEO_EVENTS.filter(e => e.type === 'CCTV').length + TIMELINE_EVENTS.filter(e => e.type === 'CCTV').length,
    withSourceFile: GEO_EVENTS.filter(e => e.type === 'CCTV' && e.sourceFile).length,
    withEvidenceId: EVIDENCE_RECORDS.filter(e => e.type === 'CCTV' && e.evidenceId).length,
    withTimestamp: GEO_EVENTS.filter(e => e.type === 'CCTV' && e.timestamp).length,
    color: 'text-primary',
    barColor: 'bg-primary',
  },
  {
    category: 'SOCIAL',
    label: 'Social Media',
    total: GEO_EVENTS.filter(e => e.type === 'SOCIAL').length + TIMELINE_EVENTS.filter(e => e.type === 'SOCIAL').length,
    withSourceFile: GEO_EVENTS.filter(e => e.type === 'SOCIAL' && e.sourceFile).length,
    withEvidenceId: EVIDENCE_RECORDS.filter(e => e.type === 'SOCIAL').length,
    withTimestamp: GEO_EVENTS.filter(e => e.type === 'SOCIAL' && e.timestamp).length,
    color: 'text-purple-400',
    barColor: 'bg-purple-500',
  },
];

// Data freshness: days since last activity per case
const now = new Date('2026-08-26');
const freshnessData = CASES.map(c => {
  const parts = c.lastActivity.split('/');
  const d = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
  const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  return { id: c.id, title: c.title, status: c.status, lastActivity: c.lastActivity, diffDays };
});

function freshnessLabel(days: number): { label: string; color: string; dot: string } {
  if (days === 0) return { label: 'Today', color: 'text-success', dot: 'bg-success' };
  if (days <= 1) return { label: `${days}d ago`, color: 'text-success', dot: 'bg-success' };
  if (days <= 7) return { label: `${days}d ago`, color: 'text-warning', dot: 'bg-warning' };
  if (days <= 30) return { label: `${days}d ago`, color: 'text-orange-400', dot: 'bg-orange-400' };
  return { label: `${days}d ago`, color: 'text-danger', dot: 'bg-danger' };
}

function completenessPercent(cat: typeof evidenceCategories[0]): number {
  if (cat.total === 0) return 0;
  const score = (cat.withSourceFile + cat.withEvidenceId + cat.withTimestamp) / (cat.total * 3);
  return Math.min(100, Math.round(score * 100));
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function DatasetHealthScreen() {
  const [activeTab, setActiveTab] = useState<'overview' | 'traceability' | 'freshness' | 'completeness'>('overview');

  const tabs = [
    { key: 'overview', label: 'Entity Counts' },
    { key: 'traceability', label: 'Source Traceability' },
    { key: 'freshness', label: 'Data Freshness' },
    { key: 'completeness', label: 'Completeness Metrics' },
  ] as const;

  const totalRecords = entityCounts.reduce((s, e) => s + e.count, 0);
  const overallCompleteness = Math.round(
    evidenceCategories.reduce((s, c) => s + completenessPercent(c), 0) / evidenceCategories.length
  );

  return (
    <AppLayout>
      <div className="flex flex-col h-full overflow-hidden bg-background">
        {/* Header */}
        <div className="shrink-0 px-6 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Database size={16} className="text-primary" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-widest text-foreground uppercase">
                Dataset Health Monitor
              </h1>
              <p className="text-xxs text-muted-foreground font-mono mt-0.5">
                SOURCE: {SOURCE_FILE} &nbsp;·&nbsp; {DATA_VERSION} &nbsp;·&nbsp; IMPORTED: {IMPORT_TIMESTAMP}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Overall health badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-success/30 bg-success/5">
              <CheckCircle size={12} className="text-success" />
              <span className="text-xxs font-mono text-success">DATASET NOMINAL</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-warning/20 bg-warning/5">
              <div className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse" />
              <span className="text-xxs font-mono text-warning/80">SYNTHETIC DEMO</span>
            </div>
          </div>
        </div>

        {/* KPI strip */}
        <div className="shrink-0 px-6 py-3 border-b border-border grid grid-cols-4 gap-3">
          <div className="intel-card px-4 py-3 flex items-center gap-3">
            <Database size={18} className="text-primary shrink-0" />
            <div>
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-wider">Total Records</p>
              <p className="text-xl font-bold tabular-nums text-foreground">{totalRecords}</p>
            </div>
          </div>
          <div className="intel-card px-4 py-3 flex items-center gap-3">
            <Layers size={18} className="text-accent shrink-0" />
            <div>
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-wider">Entity Types</p>
              <p className="text-xl font-bold tabular-nums text-foreground">{entityCounts.length}</p>
            </div>
          </div>
          <div className="intel-card px-4 py-3 flex items-center gap-3">
            <BarChart2 size={18} className="text-success shrink-0" />
            <div>
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-wider">Completeness</p>
              <p className="text-xl font-bold tabular-nums text-success">{overallCompleteness}%</p>
            </div>
          </div>
          <div className="intel-card px-4 py-3 flex items-center gap-3">
            <RefreshCw size={18} className="text-warning shrink-0" />
            <div>
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-wider">Last Import</p>
              <p className="text-sm font-bold tabular-nums text-foreground leading-tight">26/08/2026</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="shrink-0 px-6 border-b border-border flex gap-1 pt-2">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-xs font-medium tracking-wide transition-all duration-150 border-b-2 -mb-px ${
                activeTab === tab.key
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">

          {/* ── OVERVIEW: Entity Row Counts ── */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-widest">
                Row counts per entity type — DEMO_DATA_PHASE1
              </p>
              <div className="grid grid-cols-2 gap-3">
                {entityCounts.map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.key} className={`intel-card intel-card-hover p-4 flex items-center gap-4 border ${item.border}`}>
                      <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center shrink-0`}>
                        <Icon size={18} className={item.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xxs text-muted-foreground font-mono uppercase tracking-wider truncate">{item.label}</p>
                        <p className={`text-2xl font-bold tabular-nums ${item.color}`}>{item.count}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xxs text-muted-foreground font-mono">rows</p>
                        <p className="text-xxs text-muted-foreground font-mono mt-0.5">ingested</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Import metadata */}
              <div className="intel-card p-4 mt-2">
                <p className="text-xxs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Import Metadata</p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Source Archive', value: SOURCE_FILE },
                    { label: 'Import Timestamp', value: IMPORT_TIMESTAMP },
                    { label: 'Data Version', value: DATA_VERSION },
                    { label: 'Data Mode', value: DATA_MODE.mode },
                    { label: 'Dataset ID', value: DATA_MODE.source },
                    { label: 'Idempotent Import', value: 'YES — duplicate prevention active' },
                  ].map(row => (
                    <div key={row.label}>
                      <p className="text-xxs text-muted-foreground font-mono uppercase tracking-wider">{row.label}</p>
                      <p className="text-xs text-foreground font-mono mt-0.5">{row.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── TRACEABILITY: Source File Traceability ── */}
          {activeTab === 'traceability' && (
            <div className="space-y-4">
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-widest">
                Source file traceability — every record linked to origin file
              </p>
              <div className="intel-card overflow-hidden">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left px-4 py-3 text-xxs font-semibold text-muted-foreground uppercase tracking-wider">Source Path</th>
                      <th className="text-left px-4 py-3 text-xxs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                      <th className="text-right px-4 py-3 text-xxs font-semibold text-muted-foreground uppercase tracking-wider">Records</th>
                      <th className="text-center px-4 py-3 text-xxs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sourceFiles.map((sf, i) => (
                      <tr key={i} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                        <td className="px-4 py-3 font-mono text-xxs text-accent">{sf.file}</td>
                        <td className="px-4 py-3 text-foreground">{sf.category}</td>
                        <td className="px-4 py-3 text-right tabular-nums font-mono text-foreground">{sf.records}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xxs font-mono bg-success/10 text-success border border-success/20">
                            <CheckCircle size={10} />
                            {sf.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Evidence ID traceability sample */}
              <div className="intel-card p-4">
                <p className="text-xxs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Evidence ID Traceability Sample</p>
                <div className="space-y-2">
                  {EVIDENCE_RECORDS.slice(0, 5).map(ev => (
                    <div key={ev.id} className="flex items-start gap-3 py-2 border-b border-border/40 last:border-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xxs font-mono text-primary">{ev.evidenceId}</span>
                          <span className="text-xxs text-muted-foreground">·</span>
                          <span className="text-xxs font-mono text-muted-foreground">{ev.sourceRecordId}</span>
                        </div>
                        <p className="text-xxs text-foreground mt-0.5 truncate">{ev.description}</p>
                        <p className="text-xxs font-mono text-accent mt-0.5 truncate">{ev.sourceFile}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── FRESHNESS: Data Freshness Indicators ── */}
          {activeTab === 'freshness' && (
            <div className="space-y-4">
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-widest">
                Data freshness — days since last activity per case
              </p>
              <div className="grid grid-cols-1 gap-2">
                {freshnessData.map(item => {
                  const f = freshnessLabel(item.diffDays);
                  const statusClass =
                    item.status === 'ACTIVE' ? 'status-active' :
                    item.status === 'SOLVED' ? 'status-solved' :
                    item.status === 'PENDING' ? 'status-pending' : 'status-investigation';
                  return (
                    <div key={item.id} className="intel-card intel-card-hover p-4 flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full shrink-0 ${f.dot}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground truncate">{item.title}</p>
                        <p className="text-xxs text-muted-foreground font-mono mt-0.5">Last activity: {item.lastActivity}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`text-xs font-mono font-bold ${f.color}`}>{f.label}</span>
                        <span className={`text-xxs px-2 py-0.5 rounded font-mono ${statusClass}`}>{item.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Freshness legend */}
              <div className="intel-card p-4">
                <p className="text-xxs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Freshness Legend</p>
                <div className="flex flex-wrap gap-4">
                  {[
                    { dot: 'bg-success', label: 'Today / 1 day — Current' },
                    { dot: 'bg-warning', label: '2–7 days — Recent' },
                    { dot: 'bg-orange-400', label: '8–30 days — Aging' },
                    { dot: 'bg-danger', label: '30+ days — Stale' },
                  ].map(l => (
                    <div key={l.label} className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${l.dot}`} />
                      <span className="text-xxs text-muted-foreground font-mono">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── COMPLETENESS: Evidence Category Metrics ── */}
          {activeTab === 'completeness' && (
            <div className="space-y-4">
              <p className="text-xxs text-muted-foreground font-mono uppercase tracking-widest">
                Completeness metrics by evidence category
              </p>
              <div className="grid grid-cols-2 gap-4">
                {evidenceCategories.map(cat => {
                  const pct = completenessPercent(cat);
                  return (
                    <div key={cat.category} className="intel-card p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-xs font-bold font-mono tracking-widest ${cat.color}`}>{cat.category}</p>
                          <p className="text-xxs text-muted-foreground mt-0.5">{cat.label}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold tabular-nums ${cat.color}`}>{pct}%</p>
                          <p className="text-xxs text-muted-foreground font-mono">complete</p>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div
                          className={`h-full rounded-full ${cat.barColor} transition-all duration-700`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      {/* Sub-metrics */}
                      <div className="space-y-2">
                        {[
                          { label: 'Total Records', value: cat.total, icon: Database },
                          { label: 'With Source File', value: cat.withSourceFile, icon: FileText },
                          { label: 'With Evidence ID', value: cat.withEvidenceId, icon: Shield },
                          { label: 'With Timestamp', value: cat.withTimestamp, icon: Clock },
                        ].map(m => {
                          const MIcon = m.icon;
                          const subPct = cat.total > 0 ? Math.round((m.value / cat.total) * 100) : 0;
                          return (
                            <div key={m.label} className="flex items-center gap-2">
                              <MIcon size={11} className="text-muted-foreground shrink-0" />
                              <span className="text-xxs text-muted-foreground flex-1 font-mono">{m.label}</span>
                              <span className="text-xxs tabular-nums text-foreground font-mono">{m.value}</span>
                              <span className="text-xxs text-muted-foreground font-mono w-8 text-right">{subPct}%</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Overall completeness summary */}
              <div className="intel-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xxs font-semibold tracking-widest text-muted-foreground uppercase">Overall Dataset Completeness</p>
                  <span className="text-sm font-bold text-success tabular-nums">{overallCompleteness}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-success transition-all duration-700"
                    style={{ width: `${overallCompleteness}%` }}
                  />
                </div>
                <p className="text-xxs text-muted-foreground font-mono mt-2">
                  Completeness score = avg of (source file coverage + evidence ID coverage + timestamp coverage) across all evidence categories.
                </p>
              </div>

              {/* Correlated evidence note */}
              <div className="intel-card p-4 border border-warning/20 bg-warning/5">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={14} className="text-warning shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-warning">Correlated Evidence Records</p>
                    <p className="text-xxs text-muted-foreground mt-1">
                      {EVIDENCE_RECORDS.filter(e => e.isCorrelated).length} of {EVIDENCE_RECORDS.length} evidence records are marked as analytically correlated.
                      These represent cross-source signal matches (CDR + Banking, CCTV + Social) and are labelled as{' '}
                      <span className="text-warning font-mono">ANALYTICAL CORRELATION</span> — not proof of criminal activity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </AppLayout>
  );
}
