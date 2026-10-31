import React from 'react';
import { Flame, Plus, Search, CalendarClock } from 'lucide-react';
import { useTrackerStore, useEvaluatedQuestions } from '@/store';
import { Button } from '@/components/common';


export const Header = ({ onOpenAddModal }) => {
  const activeTab = useTrackerStore((state) => state.activeTab);
  const streak = useTrackerStore((state) => state.streak);
  const searchQuery = useTrackerStore((state) => state.searchQuery);
  const setSearchQuery = useTrackerStore((state) => state.setSearchQuery);
  const evaluatedQuestions = useEvaluatedQuestions();

  const dueCount = evaluatedQuestions.filter((q) => q.status.includes('Due')).length;

  const tabTitles = {
    dashboard: 'Daily Revision Dashboard',
    questions: 'Question Repository',
    stats: 'Progress & Retention Analytics',
    settings: 'Settings & Data Management'
  };

  return (
    <header className="h-14 bg-bg-surface border-b border-border-subtle flex items-center justify-between px-6 z-10 sticky top-0">
      {/* Title */}
      <div className="flex items-center gap-3">
        <h1 className="text-base font-bold text-text-heading tracking-tight">
          {tabTitles[activeTab] || 'DSA Revision Tracker'}
        </h1>
        {dueCount > 0 && activeTab === 'dashboard' && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-status-warning-dim text-status-warning border border-status-warning/20">
            <CalendarClock size={12} />
            {dueCount} due
          </span>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Search input in header */}
        <div className="relative hidden md:block">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search problems (Ctrl+K)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-56 bg-bg-input border border-border-default rounded-md pl-8 pr-3 py-1.5 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
          />
        </div>

        {/* Streak Indicator Pill */}
        <div
          className="flex items-center gap-1.5 px-3 py-1 bg-bg-elevated border border-border-default rounded-full shadow-streak-glow select-none"
          title={`Current Streak: ${streak?.currentStreak || 0} days`}
        >
          <Flame className="w-4 h-4 text-streak-fire fill-streak-fire drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]" />
          <span className="font-mono text-xs font-bold text-text-heading">
            {streak?.currentStreak || 0}
          </span>
          <span className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold">
            day
          </span>
        </div>

        {/* Add Question Button */}
        <Button
          onClick={onOpenAddModal}
          size="sm"
          icon={Plus}
          className="font-semibold"
        >
          Add Question
        </Button>
      </div>
    </header>
  );
};
