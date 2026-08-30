'use client';

import React, { useState, useEffect } from 'react';
import GISKPICards from './GISKPICards';
import GISFilters from './GISFilters';
import IntelligencePanel from './IntelligencePanel';
import dynamic from 'next/dynamic';
import type { GeoEvent } from '@/lib/demoData';
import type { GISFilterState } from './GISFilters';

const GISMap = dynamic(() => import('./GISMap'), { ssr: false });

const defaultFilters: GISFilterState = {
  status: 'ALL',
  eventType: 'ALL',
  entityType: 'ALL',
  timeRange: 'ALL',
  showHotspots: true,
  showMovement: false,
};

export default function GISCommandCenter() {
  const [filters, setFilters] = useState<GISFilterState>(defaultFilters);
  const [kpiFilter, setKpiFilter] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<GeoEvent | null>(null);

  // Listen for marker click events from the map
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<GeoEvent>;
      setSelectedEvent(customEvent.detail);
    };
    window.addEventListener('gis-marker-click', handler);
    return () => window.removeEventListener('gis-marker-click', handler);
  }, []);

  // KPI filter also updates status filter
  const handleKpiFilter = (filter: string | null) => {
    setKpiFilter(filter);
    if (filter === 'ACTIVE' || filter === 'SOLVED' || filter === 'PENDING') {
      setFilters(f => ({ ...f, status: filter as GISFilterState['status'] }));
    } else if (filter === 'PERSONS') {
      setFilters(f => ({ ...f, entityType: 'PERSON' }));
    } else if (filter === null) {
      setFilters(f => ({ ...f, status: 'ALL', entityType: 'ALL' }));
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0">
        <div>
          <h1 className="text-base font-bold text-foreground tracking-tight">
            GIS Intelligence Command Center
          </h1>
          <p className="text-xxs text-muted-foreground font-mono mt-0.5">
            GEOSPATIAL ANALYSIS — INDIA CRIMINAL NETWORK MAPPING
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          <span className="text-xxs font-mono text-muted-foreground">LIVE MAP</span>
        </div>
      </div>

      {/* KPI Cards */}
      <GISKPICards activeFilter={kpiFilter} onFilterChange={handleKpiFilter} />

      {/* Filters */}
      <GISFilters filters={filters} onChange={setFilters} />

      {/* Map + Intelligence Panel */}
      <div className="flex flex-1 min-h-0">
        <GISMap
          filters={filters}
          kpiFilter={kpiFilter}
          onEventSelect={setSelectedEvent}
          selectedEvent={selectedEvent}
        />
        <IntelligencePanel
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      </div>
    </div>
  );
}