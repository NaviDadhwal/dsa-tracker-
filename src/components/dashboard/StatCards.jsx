import React from 'react';
import { Target, CalendarClock, Trophy, Flame } from 'lucide-react';
import { useEvaluatedQuestions, useTrackerStore } from '@/store';


export const StatCards = () => {
  const questions = useEvaluatedQuestions();
  const streak = useTrackerStore((state) => state.streak);

  const total = questions.length;
  const due = questions.filter((q) => q.status.includes('Due')).length;
  const overdue = questions.filter((q) => q.isOverdue).length;
  const mastered = questions.filter((q) => q.status === 'Mastered').length;
  const masteredPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;

  const cards = [
    {
      label: 'Total Tracked',
      value: total,
      sub: `${masteredPercent}% overall retention`,
      icon: Target,
      color: 'text-text-heading',
      border: 'border-border-default'
    },
    {
      label: 'Due Today',
      value: due,
      sub: overdue > 0 ? `${overdue} overdue questions` : 'Up to date with schedule',
      icon: CalendarClock,
      color: due > 0 ? 'text-status-warning' : 'text-text-heading',
      border: due > 0 ? 'border-status-warning/30' : 'border-border-default',
      highlight: due > 0
    },
    {
      label: 'Mastered',
      value: mastered,
      sub: `${total - mastered} in active revision cycles`,
      icon: Trophy,
      color: 'text-status-success',
      border: 'border-border-default'
    },
    {
      label: 'Revision Streak',
      value: `${streak?.currentStreak || 0}d`,
      sub: `Best: ${streak?.longestStreak || 0} consecutive days`,
      icon: Flame,
      color: 'text-streak-fire',
      border: 'border-border-default',
      isStreak: true
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className={`bg-bg-surface border ${card.border} rounded-lg p-4 transition-all duration-200 hover:border-border-strong relative overflow-hidden`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                {card.label}
              </span>
              <Icon
                size={16}
                className={card.isStreak ? 'text-streak-fire' : 'text-text-muted'}
              />
            </div>
            <div className={`font-mono text-2xl font-extrabold ${card.color}`}>
              {card.value}
            </div>
            <p className="text-xs text-text-muted mt-1 truncate">{card.sub}</p>
          </div>
        );
      })}
    </div>
  );
};
