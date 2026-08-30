'use client';

import React, { useState, useCallback } from 'react';
import type { GeoEvent } from '@/lib/demoData';
import { GEO_EVENTS, HOTSPOTS } from '@/lib/demoData';
import type { GISFilterState } from './GISFilters';

interface GISMapProps {
  filters: GISFilterState;
  kpiFilter: string | null;
  onEventSelect: (event: GeoEvent | null) => void;
  selectedEvent: GeoEvent | null;
}

const markerColors: Record<string, string> = {
  CASE: '#ef4444',
  CCTV: '#06b6d4',
  CDR: '#f59e0b',
  SOCIAL: '#a855f7',
  FINANCIAL: '#22c55e',
  EVIDENCE: '#94a3b8',
};

const statusColors: Record<string, string> = {
  ACTIVE: '#ef4444',
  SOLVED: '#22c55e',
  PENDING: '#f59e0b',
  UNDER_INVESTIGATION: '#06b6d4',
};

// Simple equirectangular projection for India
// India bounding box: lat 8–37, lng 68–97
const MAP_WIDTH = 800;
const MAP_HEIGHT = 600;
const LAT_MIN = 7.5;
const LAT_MAX = 37.5;
const LNG_MIN = 67.5;
const LNG_MAX = 97.5;

function project(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * MAP_WIDTH;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * MAP_HEIGHT;
  return { x, y };
}

// Simplified India state outlines as SVG path data (approximate polygons)
const INDIA_STATES = [
  // Maharashtra
  { name: 'Maharashtra', d: 'M 230,340 L 260,320 L 290,330 L 310,360 L 290,390 L 260,400 L 230,380 Z', fill: '#1a2744' },
  // Delhi
  { name: 'Delhi', d: 'M 290,185 L 300,180 L 308,188 L 300,196 Z', fill: '#1a2744' },
  // Karnataka
  { name: 'Karnataka', d: 'M 240,400 L 270,390 L 295,410 L 285,450 L 255,460 L 230,440 Z', fill: '#1a2744' },
  // Tamil Nadu
  { name: 'Tamil Nadu', d: 'M 270,450 L 300,440 L 310,480 L 290,520 L 265,510 L 255,475 Z', fill: '#1a2744' },
  // Telangana
  { name: 'Telangana', d: 'M 295,380 L 325,370 L 340,395 L 325,420 L 295,415 Z', fill: '#1a2744' },
  // Gujarat
  { name: 'Gujarat', d: 'M 175,280 L 210,265 L 235,280 L 230,320 L 200,335 L 170,315 Z', fill: '#1a2744' },
  // West Bengal
  { name: 'West Bengal', d: 'M 420,270 L 445,260 L 455,290 L 445,320 L 420,315 L 410,290 Z', fill: '#1a2744' },
  // Rajasthan
  { name: 'Rajasthan', d: 'M 210,200 L 270,185 L 295,215 L 280,265 L 235,275 L 200,250 Z', fill: '#1a2744' },
  // Uttar Pradesh
  { name: 'Uttar Pradesh', d: 'M 295,195 L 370,185 L 390,215 L 370,255 L 310,260 L 285,235 Z', fill: '#1a2744' },
  // Madhya Pradesh
  { name: 'Madhya Pradesh', d: 'M 265,265 L 360,255 L 375,290 L 350,325 L 290,330 L 255,305 Z', fill: '#1a2744' },
  // Andhra Pradesh
  { name: 'Andhra Pradesh', d: 'M 300,415 L 345,400 L 360,435 L 340,470 L 305,475 L 290,445 Z', fill: '#1a2744' },
  // Punjab/Haryana
  { name: 'Punjab/Haryana', d: 'M 255,155 L 300,148 L 310,175 L 295,190 L 260,185 Z', fill: '#1a2744' },
  // Bihar/Jharkhand
  { name: 'Bihar/Jharkhand', d: 'M 375,230 L 420,225 L 430,260 L 415,290 L 375,285 L 360,255 Z', fill: '#1a2744' },
  // Odisha
  { name: 'Odisha', d: 'M 390,295 L 430,285 L 445,320 L 430,355 L 395,355 L 375,325 Z', fill: '#1a2744' },
  // Kerala
  { name: 'Kerala', d: 'M 240,460 L 260,450 L 265,510 L 248,530 L 232,510 Z', fill: '#1a2744' },
  // Assam/NE
  { name: 'Assam/NE', d: 'M 490,215 L 540,205 L 555,235 L 530,260 L 490,255 Z', fill: '#1a2744' },
  // Himachal/Uttarakhand
  { name: 'Himachal/Uttarakhand', d: 'M 285,140 L 340,130 L 360,160 L 340,185 L 295,185 Z', fill: '#1a2744' },
  // J&K
  { name: 'J&K', d: 'M 255,90 L 310,75 L 340,105 L 320,140 L 280,145 Z', fill: '#1a2744' },
];

// City label positions
const CITY_LABELS = [
  { name: 'Mumbai', lat: 19.076, lng: 72.877 },
  { name: 'Delhi', lat: 28.613, lng: 77.209 },
  { name: 'Bangalore', lat: 12.971, lng: 77.594 },
  { name: 'Chennai', lat: 13.082, lng: 80.270 },
  { name: 'Hyderabad', lat: 17.385, lng: 78.486 },
  { name: 'Pune', lat: 18.520, lng: 73.856 },
  { name: 'Kolkata', lat: 22.572, lng: 88.363 },
  { name: 'Ahmedabad', lat: 23.022, lng: 72.571 },
];

interface TooltipState {
  event: GeoEvent;
  x: number;
  y: number;
}

export default function GISMap({ filters, kpiFilter, onEventSelect, selectedEvent }: GISMapProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const filteredEvents = GEO_EVENTS.filter(ev => {
    if (filters.status !== 'ALL' && ev.status !== filters.status) return false;
    if (filters.eventType !== 'ALL' && ev.type !== filters.eventType) return false;
    if (filters.entityType !== 'ALL' && ev.entityType !== filters.entityType) return false;
    if (kpiFilter === 'ACTIVE' && ev.status !== 'ACTIVE') return false;
    if (kpiFilter === 'SOLVED' && ev.status !== 'SOLVED') return false;
    if (kpiFilter === 'PENDING' && ev.status !== 'PENDING') return false;
    if (kpiFilter === 'PERSONS' && ev.entityType !== 'PERSON') return false;
    return true;
  });

  const handleMarkerClick = useCallback((event: GeoEvent, svgX: number, svgY: number) => {
    onEventSelect(event);
    setTooltip({ event, x: svgX, y: svgY });
  }, [onEventSelect]);

  const handleMapClick = useCallback(() => {
    setTooltip(null);
    onEventSelect(null);
  }, [onEventSelect]);

  return (
    <div className="relative flex-1 w-full h-full bg-[#060d1f] overflow-hidden" style={{ minHeight: 400 }}>
      {/* Event count overlay */}
      <div className="absolute top-3 left-3 z-10 px-2.5 py-1.5 rounded bg-[#0f1629] border border-[#1e2d4a]">
        <span className="text-xs font-mono text-[#8892b0]">
          {filteredEvents.length} EVENTS DISPLAYED
        </span>
      </div>

      {/* SVG Map */}
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="w-full h-full"
        onClick={handleMapClick}
        style={{ cursor: 'crosshair' }}
      >
        {/* Background */}
        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#060d1f" />

        {/* Grid lines */}
        {[0, 100, 200, 300, 400, 500, 600, 700, 800].map(x => (
          <line key={`vg-${x}`} x1={x} y1={0} x2={x} y2={MAP_HEIGHT} stroke="#0d1b2e" strokeWidth="0.5" />
        ))}
        {[0, 100, 200, 300, 400, 500, 600].map(y => (
          <line key={`hg-${y}`} x1={0} y1={y} x2={MAP_WIDTH} y2={y} stroke="#0d1b2e" strokeWidth="0.5" />
        ))}

        {/* State polygons */}
        {INDIA_STATES.map(state => (
          <path
            key={state.name}
            d={state.d}
            fill={state.fill}
            stroke="#1e3a5f"
            strokeWidth="1"
            opacity="0.9"
          />
        ))}

        {/* India outline (approximate) */}
        <path
          d="M 255,90 L 310,75 L 340,105 L 360,130 L 340,185 L 370,185 L 390,215 L 420,225 L 445,260 L 490,255 L 540,205 L 555,235 L 530,260 L 490,255 L 455,290 L 445,320 L 430,355 L 395,355 L 360,435 L 340,470 L 310,480 L 290,520 L 265,510 L 248,530 L 232,510 L 240,460 L 230,440 L 200,335 L 170,315 L 175,280 L 200,250 L 210,200 L 255,155 L 255,90 Z"
          fill="none"
          stroke="#1e3a5f"
          strokeWidth="1.5"
          opacity="0.6"
        />

        {/* Hotspot zones */}
        {filters.showHotspots && HOTSPOTS.map(hotspot => {
          const { x, y } = project(hotspot.lat, hotspot.lng);
          const color = hotspot.density === 'HIGH' ? '#ef4444' : '#f59e0b';
          return (
            <g key={hotspot.id}>
              <circle cx={x} cy={y} r={50} fill={color} fillOpacity={0.06} stroke={color} strokeWidth="1" strokeDasharray="4 4" />
              <circle cx={x} cy={y} r={30} fill={color} fillOpacity={0.04} stroke={color} strokeWidth="0.5" strokeDasharray="2 2" />
              <text x={x} y={y - 55} textAnchor="middle" fill={color} fontSize="8" fontFamily="monospace" opacity="0.8">
                ⚠ {hotspot.label}
              </text>
              <text x={x} y={y - 45} textAnchor="middle" fill={color} fontSize="7" fontFamily="monospace" opacity="0.6">
                {hotspot.eventCount} events
              </text>
            </g>
          );
        })}

        {/* Movement trails */}
        {(() => {
          if (!filters.showMovement) return null;

          const trailEvents = filters.selectedPerson
            ? filteredEvents.filter(e => e.entityName === filters.selectedPerson)
            : filteredEvents;

          const points = trailEvents
            .sort((a, b) => a.timestamp.localeCompare(b.timestamp))
            .map(e => project(e.lat, e.lng));

          if (points.length < 2) return null;

          return (
            <g>
              {points.slice(0, -1).map((pt, i) => {
                const nextPoint = points[i + 1];
                if (!nextPoint) return null;

                return (
                  <line
                    key={`trail-${i}`}
                    x1={pt.x} y1={pt.y}
                    x2={nextPoint.x} y2={nextPoint.y}
                    stroke="#00d4ff"
                    strokeWidth="1.5"
                    strokeDasharray="5 3"
                    opacity="0.7"
                  />
                );
              })}
            </g>
          );
        })()}

        {/* City labels */}
        {CITY_LABELS.map(city => {
          const { x, y } = project(city.lat, city.lng);
          return (
            <text key={city.name} x={x + 8} y={y + 3} fill="#2d4a6e" fontSize="7" fontFamily="monospace">
              {city.name}
            </text>
          );
        })}

        {/* Event markers */}
        {filteredEvents.map(event => {
          const { x, y } = project(event.lat, event.lng);
          const color = markerColors[event.type] || '#94a3b8';
          const isSelected = selectedEvent?.id === event.id;
          const r = isSelected ? 9 : 6;

          return (
            <g
              key={event.id}
              onClick={(e) => { e.stopPropagation(); handleMarkerClick(event, x, y); }}
              style={{ cursor: 'pointer' }}
            >
              {isSelected && (
                <circle cx={x} cy={y} r={r + 6} fill={color} fillOpacity={0.15} />
              )}
              <circle
                cx={x} cy={y} r={r}
                fill={color}
                fillOpacity={0.9}
                stroke="#060d1f"
                strokeWidth="1.5"
                filter={isSelected ? `drop-shadow(0 0 6px ${color})` : undefined}
              />
              {isSelected && (
                <circle cx={x} cy={y} r={3} fill="white" fillOpacity={0.9} />
              )}
            </g>
          );
        })}

        {/* Tooltip */}
        {tooltip && (() => {
          const { event, x, y } = tooltip;
          const color = markerColors[event.type] || '#94a3b8';
          const statusColor = statusColors[event.status] || '#94a3b8';
          const tipX = x + 15 > MAP_WIDTH - 200 ? x - 215 : x + 15;
          const tipY = y - 10 < 0 ? y + 10 : y - 10;
          return (
            <g onClick={e => e.stopPropagation()}>
              <rect x={tipX} y={tipY} width={200} height={130} rx={4} fill="#0f1629" stroke="#1e2d4a" strokeWidth="1" />
              <rect x={tipX} y={tipY} width={200} height={20} rx={4} fill={color} fillOpacity={0.15} />
              <text x={tipX + 8} y={tipY + 13} fill={color} fontSize="8" fontFamily="monospace" fontWeight="bold">{event.type}</text>
              <text x={tipX + 140} y={tipY + 13} fill={statusColor} fontSize="7" fontFamily="monospace">{event.status}</text>
              <text x={tipX + 8} y={tipY + 30} fill="#f59e0b" fontSize="8" fontFamily="monospace">{event.caseId.toUpperCase()}</text>
              <text x={tipX + 8} y={tipY + 43} fill="#e8eaf6" fontSize="7" fontFamily="monospace">{event.caseTitle.substring(0, 28)}</text>
              <text x={tipX + 8} y={tipY + 56} fill="#8892b0" fontSize="7" fontFamily="monospace">Entity: {event.entityName}</text>
              <text x={tipX + 8} y={tipY + 68} fill="#8892b0" fontSize="7" fontFamily="monospace">Time: {event.timestamp}</text>
              <text x={tipX + 8} y={tipY + 80} fill="#8892b0" fontSize="7" fontFamily="monospace">{event.district}, {event.state}</text>
              <text x={tipX + 8} y={tipY + 92} fill="#8892b0" fontSize="7" fontFamily="monospace">Src: {event.evidenceSource}</text>
              <line x1={tipX + 8} y1={tipY + 100} x2={tipX + 192} y2={tipY + 100} stroke="#1e2d4a" strokeWidth="0.5" />
              <text x={tipX + 8} y={tipY + 112} fill="#4a5568" fontSize="6" fontFamily="monospace">Risk: {event.riskLevel || 'MEDIUM'}</text>
              <text x={tipX + 8} y={tipY + 122} fill="#4a5568" fontSize="6" fontFamily="monospace">File: {event.sourceFile || 'DEMO_DATA_PHASE1'}</text>
            </g>
          );
        })()}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-3 right-3 z-10 p-2 rounded bg-[#0f1629] border border-[#1e2d4a]">
        <div className="text-xs font-mono text-[#8892b0] mb-1.5">LAYER LEGEND</div>
        <div className="space-y-1">
          {Object.entries(markerColors).map(([type, color]) => (
            <div key={type} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
              <span className="text-xs font-mono" style={{ color }}>{type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}