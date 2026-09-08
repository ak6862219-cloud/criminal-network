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
    badgeColor: 'bg-red-500',
    group: 'Analysis',
  },
  {
    key: 'nav-network',
    href: '/network-analysis',
    label: 'Network Analysis',
    icon: Network,
    badge: null,
    badgeColor: '',
    group: 'Analysis',
  },
  {
    key: 'nav-case',
    href: '/case-entity-detail',
    label: 'Case / Entity Detail',
    icon: FileText,
    badge: null,
    badgeColor: '',
    group: 'Analysis',
  },
  {
    key: 'nav-ledger',
    href: '/ledger',
    label: 'Ledger Explorer',
    icon: Database,
    badge: null,
    badgeColor: '',
    group: 'Analysis',
  },
  {
    key: 'nav-reports',
    href: '/reports',
    label: 'Reports',
    icon: FileText,
    badge: null,
    badgeColor: '',
    group: 'Intelligence',
  },
  {
    key: 'nav-entities',
    href: '/workspace',
    label: 'Entity Workspace',
    icon: Users,
    badge: null,
    badgeColor: '',
    group: 'Intelligence',
  },
  {
    key: 'nav-dataset-health',
    href: '/dataset-health',
    label: 'Dataset Health',
    icon: HeartPulse,
    badge: null,
    badgeColor: '',
    group: 'Intelligence',
  },
];

const systemItems = [
  { key: 'nav-data', href: '/data-sources', label: 'Data Sources', icon: Database },
  { key: 'nav-alerts', href: '/alerts', label: 'Alerts', icon: AlertTriangle, badge: 2 },
  { key: 'nav-settings', href: '/settings', label: 'Settings', icon: Shield },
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
      className="relative flex flex-col shrink-0 h-screen border-r border-gray-800 transition-all duration-200 ease-in-out"
      style={{ width: collapsed ? '64px' : '240px', background: '#0a0a0c' }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 h-14 shrink-0">
        <div className="flex items-center gap-2.5">
          <AppLogo size={24} />
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-white leading-none truncate">
                CrimeNet
              </span>
              <span className="text-xxs text-gray-500 leading-none mt-0.5 truncate">
                Intel Platform
              </span>
            </div>
          )}
        </div>
        
        {/* Mobile close button */}
        {onMobileClose && (
          <button 
            onClick={onMobileClose}
            className="md:hidden p-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ChevronLeft size={20} />
          </button>
        )}
      </div>

      {/* Connection Status */}
      {!collapsed && (
        <div className="mx-3 mt-3 px-2 py-1.5 rounded border border-gray-700 bg-gray-800/50">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-xxs font-medium text-gray-400">
              Connected
            </span>
          </div>
          <p className="text-xxs text-gray-500 mt-0.5 truncate">
            Last sync: 2 min ago
          </p>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {/* Group: Analysis */}
        {!collapsed && (
          <p className="text-xxs font-medium text-gray-500 px-2 py-1.5 mt-1">
            Analysis
          </p>
        )}
        {navItems
          .filter(i => i.group === 'Analysis')
          .map(item => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`
                  flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors duration-100 group relative
                  ${active
                    ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
                  }
                `}
              >
                <Icon size={16} className="shrink-0" />
                {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                {!collapsed && item.badge && (
                  <span className={`text-xxs font-medium px-1.5 py-0.5 rounded-full ${item.badgeColor} text-white`}>
                    {item.badge}
                  </span>
                )}
                {collapsed && item.badge && (
                  <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-500" />
                )}
              </Link>
            );
          })}

        {/* Group: Intelligence */}
        {!collapsed && (
          <p className="text-xxs font-medium text-gray-500 px-2 py-1.5 mt-3">
            Intelligence
          </p>
        )}
        {collapsed && <div className="my-2 border-t border-border mx-2" />}
        {navItems
          .filter(i => i.group === 'Intelligence')
          .map(item => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`
                  flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors duration-100 group relative
                  ${active
                    ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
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
          <p className="text-xxs font-medium text-gray-500 px-2 py-1.5 mt-3">
            System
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
              className={`
                flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors duration-100 relative
                ${active
                  ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
                }
              `}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
              {!collapsed && item.badge && (
                <span className="text-xxs font-medium px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
                  {item.badge}
                </span>
              )}
              {collapsed && item.badge && (
                <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-amber-500" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* System status */}
      {!collapsed && (
        <div className="px-3 pb-3 border-t border-gray-800 pt-3">
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Activity size={12} className="text-green-500 shrink-0" />
            <span className="text-xxs text-gray-400">System nominal</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-0.5">
            <Layers size={12} className="text-gray-500 shrink-0" />
            <span className="text-xxs text-gray-500 truncate">
              Updated: {DATA_MODE.lastUpdated}
            </span>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full border border-gray-700 bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors duration-100 z-10"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}