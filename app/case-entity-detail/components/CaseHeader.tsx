'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, User, Calendar, MapPin, ExternalLink } from 'lucide-react';
import type { CaseRecord } from '@/lib/demoData';
import { CaseStatusBadge, RiskBadge } from '@/components/ui/StatusBadge';

interface CaseHeaderProps {
  caseData: CaseRecord;
}

export default function CaseHeader({ caseData }: CaseHeaderProps) {
  return (
    <div className="px-6 py-4 border-b border-border bg-card/30 shrink-0">
      <div className="flex items-start gap-4">
        {/* Back */}
        <Link
          href="/"
          className="mt-0.5 w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors duration-150 shrink-0"
          aria-label="Back to GIS map"
        >
          <ArrowLeft size={13} />
        </Link>

        {/* Case icon */}
        <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
          <Shield size={18} className="text-primary" />
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xxs font-mono text-muted-foreground">{caseData.firNumber}</span>
            <CaseStatusBadge status={caseData.status} />
            <RiskBadge risk={caseData.riskLevel} />
          </div>
          <h1 className="text-lg font-bold text-foreground mt-1 leading-tight">{caseData.title}</h1>
          <div className="flex items-center gap-4 mt-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <User size={11} className="text-muted-foreground" />
              <span className="text-xxs text-muted-foreground">{caseData.assignedOfficer}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={11} className="text-muted-foreground" />
              <span className="text-xxs text-muted-foreground">{caseData.district}, {caseData.state}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={11} className="text-muted-foreground" />
              <span className="text-xxs font-mono text-muted-foreground">Opened: {caseData.openedDate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={11} className="text-muted-foreground" />
              <span className="text-xxs font-mono text-muted-foreground">Last Activity: {caseData.lastActivity}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-center">
            <p className="text-xl font-bold tabular-nums font-mono text-primary">{caseData.personsOfInterest}</p>
            <p className="text-xxs text-muted-foreground">Persons</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <p className="text-xl font-bold tabular-nums font-mono text-accent">{caseData.evidenceCount}</p>
            <p className="text-xxs text-muted-foreground">Evidence</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <Link
            href={`/network-analysis`}
            className="flex items-center gap-1.5 px-3 py-2 rounded bg-primary/10 border border-primary/30 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors duration-150"
          >
            <ExternalLink size={11} />
            Network View
          </Link>
        </div>
      </div>
    </div>
  );
}