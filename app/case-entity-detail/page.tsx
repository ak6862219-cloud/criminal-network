import React, { Suspense } from 'react';
import AppLayout from '@/components/AppLayout';
import CaseEntityDetailScreen from './components/CaseEntityDetailScreen';

export default function CaseEntityDetailPage() {
  return (
    <AppLayout>
      <Suspense fallback={<div className="flex items-center justify-center h-full text-[#8892b0] font-mono text-sm">Loading case details...</div>}>
        <CaseEntityDetailScreen />
      </Suspense>
    </AppLayout>
  );
}