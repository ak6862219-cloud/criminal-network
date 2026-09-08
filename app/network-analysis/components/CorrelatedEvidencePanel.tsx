'use client';

import React from 'react';
import { AlertTriangle, Link2 } from 'lucide-react';
import { EVIDENCE_RECORDS } from '@/lib/demoData';

export default function CorrelatedEvidencePanel() {
  const correlated = EVIDENCE_RECORDS?.filter(e => e?.isCorrelated);

  return (
    <div className="border border-amber-500/20 rounded-md p-3 mx-3 mb-3 space-y-2 bg-gray-900/50">
      <div className="flex items-center gap-2">
        <AlertTriangle size={12} className="text-amber-400" />
        <p className="text-xxs font-medium text-amber-400">
          Correlated evidence — {correlated?.length} cross-source matches
        </p>
      </div>
      <p className="text-xxs text-gray-400 leading-relaxed">
        The following are analytical correlations across data sources. These are signals for further investigation — not proof of criminal activity.
      </p>
      <div className="space-y-2 max-h-36 overflow-y-auto">
        {correlated?.map(ev => (
          <div key={`corr-ev-${ev?.id}`} className="rounded p-2 space-y-1 bg-gray-800/50 border border-gray-800">
            <div className="flex items-center gap-2">
              <Link2 size={10} className="text-amber-400 shrink-0" />
              <p className="text-xxs text-gray-300">{ev?.evidenceId}</p>
            </div>
            <p className="text-xxs text-gray-300 leading-relaxed">{ev?.description}</p>
            {ev?.correlationNote && (
              <p className="text-xxs text-amber-400/80 leading-relaxed border-t border-gray-800 pt-1 mt-1">
                {ev?.correlationNote}
              </p>
            )}
            <p className="text-xxs text-gray-500">{ev?.timestamp}</p>
          </div>
        ))}
      </div>
    </div>
  );
}