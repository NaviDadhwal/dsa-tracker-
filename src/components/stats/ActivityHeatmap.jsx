import React, { useMemo } from 'react';
import dayjs from 'dayjs';
import { useTrackerStore } from '@/store';


export const ActivityHeatmap = () => {
  const streak = useTrackerStore((state) => state.streak);
  const questions = useTrackerStore((state) => state.questions);

  // Compute activity counts per date from questions (solved dates + revision done dates) and streak activeDates
  const activityMap = useMemo(() => {
    const map = {};

    // 1. Solved dates
    questions.forEach((q) => {
      if (q.dateSolved) {
        map[q.dateSolved] = (map[q.dateSolved] || 0) + 1;
      }
      if (q.rev1Done) {
        map[q.rev1Done] = (map[q.rev1Done] || 0) + 1;
      }
      if (q.rev2Done) {
        map[q.rev2Done] = (map[q.rev2Done] || 0) + 1;
      }
      if (q.rev3Done) {
        map[q.rev3Done] = (map[q.rev3Done] || 0) + 1;
      }
    });

    // 2. Active dates from streak tracker
    (streak?.activeDates || []).forEach((d) => {
      if (!map[d]) {
        map[d] = 1;
      }
    });

    return map;
  }, [questions, streak]);

  // Generate 53 weeks (371 days) ending today
  const weeks = useMemo(() => {
    const grid = [];
    const today = dayjs();
    const start = today.subtract(52, 'week').startOf('week');

    let currentDay = start;
    let currentWeek = [];

    while (currentDay.isBefore(today.add(1, 'day'))) {
      const dateStr = currentDay.format('YYYY-MM-DD');
      const count = activityMap[dateStr] || 0;

      currentWeek.push({
        date: dateStr,
        dayOfMonth: currentDay.date(),
        count
      });

      if (currentWeek.length === 7) {
        grid.push(currentWeek);
        currentWeek = [];
      }

      currentDay = currentDay.add(1, 'day');
    }

    if (currentWeek.length > 0) {
      grid.push(currentWeek);
    }

    return grid;
  }, [activityMap]);

  const getColorClass = (count) => {
    if (count === 0) return 'bg-[#1A1A1A] hover:border-border-strong';
    if (count <= 2) return 'bg-[#1E3A5F] hover:bg-blue-800';
    if (count <= 5) return 'bg-[#2563EB] hover:bg-blue-600';
    if (count <= 8) return 'bg-[#3B82F6] hover:bg-blue-400';
    return 'bg-[#60A5FA] shadow-[0_0_8px_rgba(96,165,250,0.5)]';
  };

  return (
    <div className="bg-bg-surface border border-border-default rounded-lg p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-text-heading">
          Yearly Retention Activity Heatmap
        </h3>
        <div className="flex items-center gap-1.5 text-[11px] text-text-muted select-none">
          <span>Less</span>
          <div className="w-2.5 h-2.5 rounded-sm bg-[#1A1A1A]" />
          <div className="w-2.5 h-2.5 rounded-sm bg-[#1E3A5F]" />
          <div className="w-2.5 h-2.5 rounded-sm bg-[#2563EB]" />
          <div className="w-2.5 h-2.5 rounded-sm bg-[#3B82F6]" />
          <div className="w-2.5 h-2.5 rounded-sm bg-[#60A5FA]" />
          <span>More</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="inline-flex gap-1">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1">
              {week.map((day) => (
                <div
                  key={day.date}
                  className={`w-3 h-3 rounded-[2px] transition-colors border border-transparent cursor-pointer ${getColorClass(
                    day.count
                  )}`}
                  title={`${day.date}: ${day.count} activities`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-text-muted">
        Every solved problem and marked revision contributes to consistency streaks.
      </p>
    </div>
  );
};
