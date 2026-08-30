'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  Map,
  Network,
  FileText,
  ChevronLeft,
  ChevronRight,
  Activity,
  AlertTriangle,
  Database,
  Shield,
  Layers,
  Users,
  HeartPulse,
} from 'lucide-react';
import { DATA_MODE } from '@/lib/demoData';
import Icon from '@/components/ui/AppIcon';


const navItems = [
  {
    key: 'nav-gis',
    href: '/',
    label: 'GIS Intelligence',
    icon: Map,
    badge: 3,
    badgeColor: 'bg-danger',
    group: 'ANALYSIS',
  },
  {
    key: 'nav-network',
    href: '/network-analysis',
    label: 'Network Analysis',
    icon: Network,
    badge: null,
    badgeColor: '',
    group: 'ANALYSIS',
  },
  {
    key: 'nav-case',
    href: '/case-entity-detail',
    label: 'Case / Entity Detail',
    icon: FileText,
    badge: null,
    badgeColor: '',
    group: 'ANALYSIS',
  },
  {
    key: 'nav-ledger',
    href: '/ledger',
    label: 'Ledger Explorer',
    icon: Database,
    badge: null,
    badgeColor: '',
    group: 'ANALYSIS',
  },
  {
    key: 'nav-reports',
    href: '/reports',
    label: 'Reports',
    icon: FileText,
    badge: null,
    badgeColor: '',
    group: 'INTELLIGENCE',
  },
  {
    key: 'nav-entities',
    href: '/workspace',
    label: 'Entity Workspace',
    icon: Users,
    badge: null,
    badgeColor: '',
    group: 'INTELLIGENCE',
  },
  {
    key: 'nav-dataset-health',
    href: '/dataset-health',
    label: 'Dataset Health',
    icon: HeartPulse,
    badge: null,
    badgeColor: '',
    group: 'INTELLIGENCE',
  },
];

const systemItems = [
  { key: 'nav-data', href: '/data-sources', label: 'Data Sources', icon: Database },
  { key: 'nav-alerts', href: '/alerts', label: 'Alerts', icon: AlertTriangle, badge: 2 },
  { key: 'nav-settings', href: '/settings', label: 'System Settings', icon: Shield },
];

export default function Sidebar({ onMobileClose }: { onMobileClose?: () => void }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside
      className="relative flex flex-col shrink-0 h-screen border-r border-border transition-all duration-300 ease-in-out"
      style={{ width: collapsed ? '64px' : '240px', background: '#070709' }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-border h-14 shrink-0">
        <div className="flex items-center gap-2.5">
          <AppLogo size={28} />
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold tracking-widest text-primary leading-none truncate">
                CRIMENET
              </span>
              <span className="text-xxs text-muted-foreground tracking-wider leading-none mt-0.5 truncate">
                INTEL v2.0.0
              </span>
            </div>
          )}
        </div>
        
        {/* Mobile close button */}
        {onMobileClose && (
          <button 
            onClick={onMobileClose}
            className="md:hidden p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary"
          >
            <ChevronLeft size={20} />
          </button>
        )}
      </div>

      {/* Security Status Indicator */}
      {!collapsed && (
        <div className="mx-3 mt-3 px-2 py-1.5 rounded border border-emerald-500/20 bg-emerald-500/5">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xxs font-mono text-emerald-500/90 tracking-wider font-semibold">
              SECURE NODE
            </span>
          </div>
          <p className="text-xxs text-muted-foreground mt-0.5 font-mono truncate">
            ENCRYPTED LINK
          </p>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {/* Group: ANALYSIS */}
        {!collapsed && (
          <p className="text-xxs font-semibold tracking-widest text-muted-foreground px-2 py-1.5 mt-1">
            ANALYSIS
          </p>
        )}
        {navItems
          .filter(i => i.group === 'ANALYSIS')
          .map(item => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`
                  flex items-center gap-3 px-2.5 py-2 rounded-md text-sm font-medium transition-all duration-150 group relative
                  ${active
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:bg-secondary hover:text-foreground border border-transparent'
                  }
                `}
              >
                <Icon size={16} className="shrink-0" />
                {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                {!collapsed && item.badge && (
                  <span className={`text-xxs font-bold px-1.5 py-0.5 rounded-full ${item.badgeColor} text-white`}>
                    {item.badge}
                  </span>
                )}
                {collapsed && item.badge && (
                  <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-danger" />
                )}
              </Link>
            );
          })}

        {/* Group: INTELLIGENCE */}
        {!collapsed && (
          <p className="text-xxs font-semibold tracking-widest text-muted-foreground px-2 py-1.5 mt-3">
            INTELLIGENCE
          </p>
        )}
        {collapsed && <div className="my-2 border-t border-border mx-2" />}
        {navItems
          .filter(i => i.group === 'INTELLIGENCE')
          .map(item => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`
                  flex items-center gap-3 px-2.5 py-2 rounded-md text-sm font-medium transition-all duration-150 group relative
                  ${active
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:bg-secondary hover:text-foreground border border-transparent'
                  }
                `}
              >
                <Icon size={16} className="shrink-0" />
                {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
              </Link>
            );
          })}

        {/* System */}
        {!collapsed && (
          <p className="text-xxs font-semibold tracking-widest text-muted-foreground px-2 py-1.5 mt-3">
            SYSTEM
          </p>
        )}
        {collapsed && <div className="my-2 border-t border-border mx-2" />}
        {systemItems.map(item => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-2.5 py-2 rounded-md text-sm font-medium transition-all duration-150 relative ${active ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:bg-secondary hover:text-foreground border border-transparent'}`}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
              {!collapsed && item.badge && (
                <span className="text-xxs font-bold px-1.5 py-0.5 rounded-full bg-warning/20 text-warning">
                  {item.badge}
                </span>
              )}
              {collapsed && item.badge && (
                <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-warning" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* System status */}
      {!collapsed && (
        <div className="px-3 pb-3 border-t border-border pt-3">
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Activity size={12} className="text-success shrink-0" />
            <span className="text-xxs text-muted-foreground font-mono">SYSTEM NOMINAL</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-0.5">
            <Layers size={12} className="text-accent shrink-0" />
            <span className="text-xxs text-muted-foreground font-mono truncate">
              UPD: {DATA_MODE.lastUpdated}
            </span>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-150 z-10"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}