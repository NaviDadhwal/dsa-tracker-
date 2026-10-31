import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { useTrackerStore } from '@/store';
import { PREDEFINED_TOPICS, PLATFORMS } from '@/utils';


export const QuestionFilters = () => {
  const searchQuery = useTrackerStore((state) => state.searchQuery);
  const setSearchQuery = useTrackerStore((state) => state.setSearchQuery);
  const selectedTopic = useTrackerStore((state) => state.selectedTopic);
  const setSelectedTopic = useTrackerStore((state) => state.setSelectedTopic);
  const selectedDifficulty = useTrackerStore((state) => state.selectedDifficulty);
  const setSelectedDifficulty = useTrackerStore((state) => state.setSelectedDifficulty);
  const selectedStatus = useTrackerStore((state) => state.selectedStatus);
  const setSelectedStatus = useTrackerStore((state) => state.setSelectedStatus);
  const selectedPlatform = useTrackerStore((state) => state.selectedPlatform);
  const setSelectedPlatform = useTrackerStore((state) => state.setSelectedPlatform);

  const isFiltered =
    searchQuery !== '' ||
    selectedTopic !== 'All' ||
    selectedDifficulty !== 'All' ||
    selectedStatus !== 'All' ||
    selectedPlatform !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedTopic('All');
    setSelectedDifficulty('All');
    setSelectedStatus('All');
    setSelectedPlatform('All');
  };

  return (
    <div className="bg-bg-surface border border-border-default rounded-lg p-3.5 space-y-3">
      <div className="flex flex-col md:flex-row items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search problems, patterns, platforms, or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-bg-input border border-border-default rounded-md pl-9 pr-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:ring-1 focus:ring-accent outline-none"
          />
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Platform Select */}
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="bg-bg-input border border-border-default rounded-md px-2.5 py-2 text-xs text-text-primary focus:border-accent outline-none font-medium"
            title="Filter by platform"
          >
            <option value="All">All Platforms</option>
            {PLATFORMS.map((plat) => (
              <option key={plat.id} value={plat.name}>
                {plat.shortName === 'TUF' ? 'Striver (TUF)' : plat.shortName}
              </option>
            ))}
          </select>

          {/* Topic Select */}
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="bg-bg-input border border-border-default rounded-md px-2.5 py-2 text-xs text-text-primary focus:border-accent outline-none font-medium"
          >
            <option value="All">All Topics</option>
            {PREDEFINED_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>

          {/* Difficulty Select */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="bg-bg-input border border-border-default rounded-md px-2.5 py-2 text-xs text-text-primary focus:border-accent outline-none font-medium"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          {/* Status Select */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-bg-input border border-border-default rounded-md px-2.5 py-2 text-xs text-text-primary focus:border-accent outline-none font-medium"
          >
            <option value="All">All Statuses</option>
            <option value="Due">Any Due</option>
            <option value="Overdue">Overdue Only</option>
            <option value="Pending">Pending Revisions</option>
            <option value="Mastered">Mastered</option>
          </select>

          {/* Reset button */}
          {isFiltered && (
            <button
              onClick={resetFilters}
              className="p-2 text-text-muted hover:text-text-primary bg-bg-elevated rounded-md border border-border-subtle transition-colors flex items-center gap-1 text-xs"
              title="Reset all filters"
            >
              <RotateCcw size={13} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
