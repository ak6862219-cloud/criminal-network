'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { MapPin } from 'lucide-react';
import { GEO_EVENTS } from '@/lib/demoData';
import type { CaseRecord, GeoEvent } from '@/lib/demoData';

const GISMap = dynamic(() => import('@/app/components/GISMap'), { ssr: false });

interface GeospatialTabProps {
  caseData: CaseRecord;
}

export default function GeospatialTab({ caseData }: GeospatialTabProps) {
  const [selectedEvent, setSelectedEvent] = useState<GeoEvent | null>(null);
  const caseEvents = GEO_EVENTS.filter(e => e.caseId === caseData.id);

  const defaultFilters = {
    status: 'ALL' as const,
    eventType: 'ALL' as const,
    entityType: 'ALL' as const,
    timeRange: 'ALL' as const,
    showHotspots: false,
    showMovement: false,
  };

  return (
    <div className="p-6 space-y-4 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <MapPin size={13} className="text-primary" />
          <p className="text-xs font-semibold tracking-wider text-foreground">
            GEOSPATIAL EVENTS — {caseEvents.length} LOCATIONS
          </p>
        </div>
      </div>

      {/* Event list */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-2 shrink-0">
        {caseEvents.map(ev => (
          <button
            key={`geo-ev-${ev.id}`}
            onClick={() => setSelectedEvent(ev)}
            className={`intel-card border p-3 text-left hover:border-primary/40 transition-all duration-150 ${
              selectedEvent?.id === ev.id ? 'border-primary/50 bg-primary/5' : 'border-border'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xxs font-mono font-semibold ${
                ev.type === 'CCTV' ? 'text-accent' :
                ev.type === 'CDR' ? 'text-primary' :
                ev.type === 'FINANCIAL' ? 'text-success' :
                ev.type === 'SOCIAL'? 'text-purple-400' : 'text-warning'
              }`}>{ev.type}</span>
              <span className="text-xxs text-muted-foreground font-mono">{ev.timestamp}</span>
            </div>
            <p className="text-xs text-foreground leading-relaxed">{ev.description}</p>
            <p className="text-xxs text-muted-foreground font-mono mt-1">
              {ev.district}, {ev.state} · {ev.lat.toFixed(4)}°N {ev.lng.toFixed(4)}°E
            </p>
          </button>
        ))}
        {caseEvents.length === 0 && (
          <div className="col-span-2 flex flex-col items-center justify-center py-12 gap-3">
            <MapPin size={24} className="text-muted-foreground/30" />
            <p className="text-xs text-muted-foreground">No geospatial events for this case</p>
          </div>
        )}
      </div>

      {/* Mini map */}
      {caseEvents.length > 0 && (
        <div className="flex-1 min-h-0 rounded-lg overflow-hidden border border-border" style={{ minHeight: '320px' }}>
          <GISMap
            filters={defaultFilters}
            kpiFilter={null}
            onEventSelect={setSelectedEvent}
            selectedEvent={selectedEvent}
          />
        </div>
      )}
    </div>
  );
}