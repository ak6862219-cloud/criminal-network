'use client';

import React, { useState } from 'react';
import { Search, Database, AlertTriangle, Phone, CreditCard, Camera, FileText, MessageSquare } from 'lucide-react';
import type { EventType } from '@/lib/demoData';
import { EVIDENCE_RECORDS } from '@/lib/demoData';
import Icon from '@/components/ui/AppIcon';


interface EvidenceTabProps {
  caseId: string;
}

const typeIcons: Record<EventType, React.ElementType> = {
  CDR: Phone,
  FINANCIAL: CreditCard,
  CCTV: Camera,
  SOCIAL: MessageSquare,
  EVIDENCE: FileText,
  CASE: FileText,
};

const typeColors: Record<EventType, string> = {
  CDR: 'text-primary',
  FINANCIAL: 'text-success',
  CCTV: 'text-accent',
  SOCIAL: 'text-purple-400',
  EVIDENCE: 'text-muted-foreground',
  CASE: 'text-warning',
};

export default function EvidenceTab({ caseId }: EvidenceTabProps) {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const records = EVIDENCE_RECORDS
    .filter(e => e.caseId === caseId)
    .filter(e =>
      search === '' ||
      e.description.toLowerCase().includes(search.toLowerCase()) ||
      e.evidenceId.toLowerCase().includes(search.toLowerCase()) ||
      e.sourceFile.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="p-6 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search evidence records..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-card border border-border rounded px-9 py-2 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 font-mono"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xxs font-mono text-muted-foreground">
          {records.length} records
        </span>
      </div>

      {/* Evidence table */}
      {records.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <Database size={28} className="text-muted-foreground/30" />
          <p className="text-xs text-muted-foreground">No evidence records found</p>
        </div>
      ) : (
        <div className="intel-card border border-border overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                {['Evidence ID', 'Type', 'Description', 'Timestamp', 'Source File', 'Correlated'].map(col => (
                  <th key={`th-${col}`} className="px-3 py-2.5 text-left text-xxs font-semibold tracking-wider text-muted-foreground whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {records.map(ev => {
                const Icon = typeIcons[ev.type] || FileText;
                const color = typeColors[ev.type] || 'text-muted-foreground';
                const isExpanded = expandedId === ev.id;
                return (
                  <React.Fragment key={`ev-row-${ev.id}`}>
                    <tr
                      className={`hover:bg-secondary/30 transition-colors duration-150 cursor-pointer ${ev.isCorrelated ? 'bg-warning/5' : ''}`}
                      onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                    >
                      <td className="px-3 py-2.5">
                        <span className="font-mono text-primary text-xxs">{ev.evidenceId}</span>
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <Icon size={11} className={color} />
                          <span className={`font-mono text-xxs ${color}`}>{ev.type}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 max-w-xs">
                        <p className="truncate text-foreground">{ev.description}</p>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span className="font-mono text-muted-foreground text-xxs">{ev.timestamp}</span>
                      </td>
                      <td className="px-3 py-2.5 max-w-xs">
                        <p className="truncate text-muted-foreground font-mono text-xxs">{ev.sourceFile}</p>
                      </td>
                      <td className="px-3 py-2.5">
                        {ev.isCorrelated ? (
                          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded correlated-badge w-fit">
                            <AlertTriangle size={9} className="text-warning" />
                            <span className="text-xxs font-mono text-warning">YES</span>
                          </div>
                        ) : (
                          <span className="text-xxs font-mono text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr key={`ev-expand-${ev.id}`} className="bg-secondary/20">
                        <td colSpan={6} className="px-4 py-3">
                          <div className="space-y-2">
                            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 text-xxs">
                              <div>
                                <p className="text-muted-foreground font-mono tracking-wider">SOURCE RECORD ID</p>
                                <p className="text-foreground font-mono mt-0.5">{ev.sourceRecordId}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground font-mono tracking-wider">EVIDENCE ID</p>
                                <p className="text-foreground font-mono mt-0.5">{ev.evidenceId}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground font-mono tracking-wider">SOURCE FILE</p>
                                <p className="text-foreground font-mono mt-0.5 break-all">{ev.sourceFile}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground font-mono tracking-wider">ENTITIES</p>
                                <p className="text-foreground font-mono mt-0.5">{ev.entities.join(', ')}</p>
                              </div>
                            </div>
                            {ev.correlationNote && (
                              <div className="mt-2 px-3 py-2 rounded bg-warning/10 border border-warning/30">
                                <div className="flex items-start gap-2">
                                  <AlertTriangle size={11} className="text-warning shrink-0 mt-0.5" />
                                  <p className="text-xxs text-warning/90 leading-relaxed">{ev.correlationNote}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}