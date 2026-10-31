import React, { useState } from 'react';
import {
  LayoutDashboard,
  ListFilter,
  BarChart3,
  Settings2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Code2
} from 'lucide-react';
import { useTrackerStore } from '@/store';


export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const activeTab = useTrackerStore((state) => state.activeTab);
  const setActiveTab = useTrackerStore((state) => state.setActiveTab);
  const streak = useTrackerStore((state) => state.streak);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'questions', label: 'All Questions', icon: ListFilter },
    { id: 'stats', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings2 }
  ];

  return (
    <aside
      className={`h-screen bg-bg-surface border-r border-border-subtle flex flex-col transition-all duration-250 select-none z-20 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-border-subtle">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center flex-shrink-0 shadow-btn-glow">
            <Code2 className="w-4 h-4 text-accent" />
          </div>
          {!collapsed && (
            <span className="font-bold text-sm tracking-tight text-text-heading whitespace-nowrap">
              DSA <span className="text-accent font-extrabold">TRACKER</span>
            </span>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-4 px-2 space-y-1">
        <div className="px-3 pb-2">
          {!collapsed && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Navigation
            </span>
          )}
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-accent/10 text-accent border-l-2 border-accent shadow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className={`flex-shrink-0 ${isActive ? 'text-accent' : ''}`} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </div>

      {/* Streak Mini Banner */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-3 bg-bg-elevated border border-border-default rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-streak-fire drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]" />
              <span className="text-xs font-semibold text-text-heading">Streak</span>
            </div>
            <span className="font-mono text-xs font-bold text-streak-fire">
              {streak?.currentStreak || 0}d
            </span>
          </div>
          <p className="text-[11px] text-text-muted mt-1">
            Keep revising daily to avoid the forgetting curve!
          </p>
        </div>
      )}

      {/* Footer Profile / Version */}
      <div className="p-3 border-t border-border-subtle flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-border-strong flex items-center justify-center font-bold text-xs text-text-heading flex-shrink-0">
          TU
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-text-heading truncate">Interview Grinder</p>
            <p className="text-[10px] text-text-muted font-mono">v1.0 • Offline Ready</p>
          </div>
        )}
      </div>
    </aside>
  );
};
