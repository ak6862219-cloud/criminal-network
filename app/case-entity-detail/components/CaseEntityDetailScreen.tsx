'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LayoutGrid, Clock, Shield, GitBranch, MapPin } from 'lucide-react';
import CaseHeader from './CaseHeader';
import CaseOverviewTab from './CaseOverviewTab';
import TimelineTab from './TimelineTab';
import EvidenceTab from './EvidenceTab';
import RelationshipsTab from './RelationshipsTab';
import GeospatialTab from './GeospatialTab';
import { CASES } from '@/lib/demoData';
import Icon from '@/components/ui/AppIcon';


type TabId = 'overview' | 'timeline' | 'evidence' | 'relationships' | 'geospatial';

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'evidence', label: 'Evidence', icon: Shield },
  { id: 'relationships', label: 'Relationships', icon: GitBranch },
  { id: 'geospatial', label: 'Geospatial', icon: MapPin },
];

export default function CaseEntityDetailScreen() {
  const searchParams = useSearchParams();
  const caseIdParam = searchParams.get('caseId');
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  // Default to first case if no param provided
  const caseData = CASES.find(c => c.id === caseIdParam) || CASES[0]!;

  return (
    <div className="flex flex-col h-full">
      {/* Case header */}
      <CaseHeader caseData={caseData} />

      {/* Case selector (quick switch) */}
      <div className="px-6 py-2 border-b border-border bg-card/20 flex items-center gap-2 overflow-x-auto shrink-0">
        <span className="text-xxs font-mono text-muted-foreground shrink-0">CASE:</span>
        {CASES.map(c => (
          <a
            key={`case-sel-${c.id}`}
            href={`/case-entity-detail?caseId=${c.id}`}
            className={`px-2.5 py-1 rounded text-xxs font-mono whitespace-nowrap transition-colors duration-150 border ${
              c.id === caseData?.id
                ? 'bg-primary/20 text-primary border-primary/40' :'border-border text-muted-foreground hover:bg-secondary'
            }`}
          >
            {c.id.toUpperCase()}
          </a>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-0 px-6 border-b border-border bg-card/10 shrink-0 overflow-x-auto">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-all duration-150 whitespace-nowrap ${
                isActive
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'overview' && <CaseOverviewTab caseData={caseData} />}
        {activeTab === 'timeline' && <TimelineTab caseId={caseData.id} />}
        {activeTab === 'evidence' && <EvidenceTab caseId={caseData.id} />}
        {activeTab === 'relationships' && <RelationshipsTab caseData={caseData} />}
        {activeTab === 'geospatial' && <GeospatialTab caseData={caseData} />}
      </div>
    </div>
  );
}