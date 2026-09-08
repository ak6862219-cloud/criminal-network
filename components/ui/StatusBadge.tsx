import React from 'react';
import type { CaseStatus, RiskLevel } from '@/lib/demoData';

interface StatusBadgeProps {
  status?: CaseStatus;
  risk?: RiskLevel;
  className?: string;
}

export function CaseStatusBadge({ status, className = '' }: { status: CaseStatus; className?: string }) {
  const map: Record<CaseStatus, { label: string; cls: string }> = {
    ACTIVE: { label: 'Active', cls: 'status-active' },
    SOLVED: { label: 'Solved', cls: 'status-solved' },
    PENDING: { label: 'Pending', cls: 'status-pending' },
    UNDER_INVESTIGATION: { label: 'Under investigation', cls: 'status-investigation' },
  };
  const { label, cls } = map[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xxs font-medium ${cls} ${className}`}>
      {label}
    </span>
  );
}

export function RiskBadge({ risk, className = '' }: { risk: RiskLevel; className?: string }) {
  const map: Record<RiskLevel, { label: string; cls: string }> = {
    CRITICAL: { label: 'Critical', cls: 'risk-critical' },
    HIGH: { label: 'High', cls: 'risk-high' },
    MEDIUM: { label: 'Medium', cls: 'risk-medium' },
    LOW: { label: 'Low', cls: 'risk-low' },
  };
  const { label, cls } = map[risk];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded border text-xxs font-medium ${cls} ${className}`}>
      {label}
    </span>
  );
}