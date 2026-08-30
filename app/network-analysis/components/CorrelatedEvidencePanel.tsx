'use client';

import React from 'react';
import { AlertTriangle, Link2 } from 'lucide-react';
import { EVIDENCE_RECORDS } from '@/lib/demoData';

export default function CorrelatedEvidencePanel() {
  const correlated = EVIDENCE_RECORDS?.filter(e => e?.isCorrelated);

  return (
    <div className="intel-card border border-warning/20 p-3 mx-3 mb-3 space-y-2">
      <div className="flex items-center gap-2">
        <AlertTriangle size={12} className="text-warning" />
        <p className="text-xxs font-semibold tracking-wider text-warning">
          CORRELATED EVIDENCE — {correlated?.length} CROSS-SOURCE MATCHES
        </p>
      </div>
      <p className="text-xxs text-muted-foreground leading-relaxed">
        The following are analytical correlations across data sources. These are signals for further investigation — not proof of criminal activity.
      </p>
      <div className="space-y-2 max-h-36 overflow-y-auto">
        {correlated?.map(ev => (
          <div key={`corr-ev-${ev?.id}`} className="correlated-badge rounded p-2 space-y-1">
            <div className="flex items-center gap-2">
              <Link2 size={10} className="text-primary shrink-0" />
              <p className="text-xxs font-mono text-foreground">{ev?.evidenceId}</p>
            </div>
            <p className="text-xxs text-foreground leading-relaxed">{ev?.description}</p>
            {ev?.correlationNote && (
              <p className="text-xxs text-warning/80 leading-relaxed border-t border-warning/20 pt-1 mt-1">
                ⚠ {ev?.correlationNote}
              </p>
            )}
            <p className="text-xxs text-muted-foreground font-mono">{ev?.timestamp}</p>
          </div>
        ))}
      </div>
    </div>
  );
}