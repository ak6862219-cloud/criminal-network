import React from 'react';
import type { CaseStatus, RiskLevel } from '@/lib/demoData';

interface StatusBadgeProps {
  status?: CaseStatus;
  risk?: RiskLevel;
  className?: string;
}

export function CaseStatusBadge({ status, className = '' }: { status: CaseStatus; className?: string }) {
  const map: Record<CaseStatus, { label: string; cls: string }> = {
    ACTIVE: { label: 'ACTIVE', cls: 'status-active' },
    SOLVED: { label: 'SOLVED', cls: 'status-solved' },
    PENDING: { label: 'PENDING', cls: 'status-pending' },
    UNDER_INVESTIGATION: { label: 'UNDER INVESTIGATION', cls: 'status-investigation' },
  };
  const { label, cls } = map[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xxs font-mono font-semibold tracking-wider ${cls} ${className}`}>
      {label}
    </span>
  );
}

export function RiskBadge({ risk, className = '' }: { risk: RiskLevel; className?: string }) {
  const map: Record<RiskLevel, { label: string; cls: string }> = {
    CRITICAL: { label: 'CRITICAL', cls: 'risk-critical' },
    HIGH: { label: 'HIGH', cls: 'risk-high' },
    MEDIUM: { label: 'MEDIUM', cls: 'risk-medium' },
    LOW: { label: 'LOW', cls: 'risk-low' },
  };
  const { label, cls } = map[risk];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded border text-xxs font-mono font-semibold tracking-wider ${cls} ${className}`}>
      {label}
    </span>
  );
}