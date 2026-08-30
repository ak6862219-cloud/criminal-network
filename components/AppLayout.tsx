'use client';

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import DataModeBanner from './DataModeBanner';
import { Menu } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--background)' }}>
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - responsive positioning */}
      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar onMobileClose={() => setMobileMenuOpen(false)} />
      </div>

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden w-full">
        {/* Mobile Header (Hamburger) */}
        <div className="md:hidden flex items-center justify-between p-3 border-b border-border bg-card shrink-0">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 rounded-md hover:bg-secondary text-foreground"
            >
              <Menu size={20} />
            </button>
            <AppLogo size={20} />
            <span className="text-sm font-bold tracking-widest text-primary">CRIMENET</span>
          </div>
        </div>

        <div className="overflow-x-auto hide-scrollbar shrink-0">
          <DataModeBanner />
        </div>
        
        <main className="flex-1 overflow-auto relative">
          {children}
        </main>
      </div>
    </div>
  );
}