import React from 'react';

export const ProgressBar = ({ completedCount = 0, showFraction = true, className = '' }) => {
  // completedCount is 0, 1, 2, or 3
  const percent = Math.min(100, Math.round((completedCount / 3) * 100));

  const tierColors = {
    0: 'bg-transparent',
    1: 'bg-tier-rev1 shadow-[0_0_8px_rgba(59,130,246,0.5)]',
    2: 'bg-tier-rev2 shadow-[0_0_8px_rgba(139,92,246,0.5)]',
    3: 'bg-tier-mastered shadow-[0_0_8px_rgba(34,197,94,0.5)]'
  };

  const activeColor = tierColors[completedCount] || tierColors[0];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="flex-1 h-1 bg-border-default rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${activeColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showFraction && (
        <span className="font-mono text-xs text-text-muted min-w-[22px] text-right font-medium">
          {completedCount}/3
        </span>
      )}
    </div>
  );
};
