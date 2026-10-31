import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';
import { Trophy, Flame, Globe, Award } from 'lucide-react';
import { ActivityHeatmap } from '@/components/stats';
import { useEvaluatedQuestions, useTrackerStore } from '@/store';
import { PLATFORMS, detectPlatform } from '@/utils';


export const StatsView = () => {
  const questions = useEvaluatedQuestions();
  const streak = useTrackerStore((state) => state.streak);

  const total = questions.length;
  const mastered = questions.filter((q) => q.status === 'Mastered').length;
  const masteryPercentage = total > 0 ? Math.round((mastered / total) * 100) : 0;

  // Topic breakdown
  const topicData = useMemo(() => {
    const counts = {};
    questions.forEach((q) => {
      counts[q.topic] = (counts[q.topic] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [questions]);

  // Difficulty breakdown
  const difficultyData = useMemo(() => {
    const counts = { Easy: 0, Medium: 0, Hard: 0 };
    questions.forEach((q) => {
      if (counts[q.difficulty] !== undefined) {
        counts[q.difficulty] += 1;
      }
    });

    return [
      { name: 'Easy', count: counts.Easy, color: '#22C55E' },
      { name: 'Medium', count: counts.Medium, color: '#F59E0B' },
      { name: 'Hard', count: counts.Hard, color: '#EF4444' }
    ];
  }, [questions]);

  // Platform breakdown
  const platformData = useMemo(() => {
    const counts = {};
    questions.forEach((q) => {
      const p = detectPlatform(q.link, q.platform);
      counts[p.name] = (counts[p.name] || 0) + 1;
    });

    return PLATFORMS.map((plat) => ({
      id: plat.id,
      name: plat.name,
      shortName: plat.shortName,
      color: plat.color,
      count: counts[plat.name] || 0,
      percentage: total > 0 ? Math.round(((counts[plat.name] || 0) / total) * 100) : 0
    })).filter((p) => p.count > 0 || p.id === 'striver');
  }, [questions, total]);

  const PIE_COLORS = [
    '#3B82F6',
    '#8B5CF6',
    '#06B6D4',
    '#22C55E',
    '#F59E0B',
    '#EC4899',
    '#6366F1',
    '#14B8A6'
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Top Streak & Mastery Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-bg-surface border border-border-default rounded-lg p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-streak-fire/15 border border-streak-fire/30 flex items-center justify-center text-streak-fire shadow-streak-glow flex-shrink-0">
            <Flame size={20} />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Current Streak
            </p>
            <p className="font-mono text-xl font-bold text-text-heading">
              {streak?.currentStreak || 0} Days
            </p>
          </div>
        </div>

        <div className="bg-bg-surface border border-border-default rounded-lg p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#EAB308]/15 border border-[#EAB308]/30 flex items-center justify-center text-[#EAB308] flex-shrink-0">
            <Award size={20} />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Longest Streak
            </p>
            <p className="font-mono text-xl font-bold text-text-heading">
              {streak?.longestStreak || 0} Days
            </p>
          </div>
        </div>

        <div className="bg-bg-surface border border-border-default rounded-lg p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-status-success-dim border border-status-success/30 flex items-center justify-center text-status-success flex-shrink-0">
            <Trophy size={20} />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Mastered Ratio
            </p>
            <p className="font-mono text-xl font-bold text-status-success">
              {mastered} / {total} ({masteryPercentage}%)
            </p>
          </div>
        </div>
      </div>

      {/* Platform Activity Distribution */}
      <div className="bg-bg-surface border border-border-default rounded-lg p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-2">
            <Globe size={15} className="text-[#FF5722]" />
            Platform Problem Breakdown
          </h3>
          <span className="text-[11px] text-text-muted">
            Optimized for Striver (takeuforward) + multi-platform tracking
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1">
          {platformData.map((plat) => (
            <div
              key={plat.id}
              className="bg-bg-input border border-border-subtle rounded-lg p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-text-secondary flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: plat.color }}
                  />
                  {plat.shortName}
                </span>
                <span className="font-mono text-xs font-bold text-text-heading">
                  {plat.count}
                </span>
              </div>
              <div className="w-full h-1.5 bg-border-default rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${plat.percentage}%`,
                    backgroundColor: plat.color
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-text-muted font-mono">
                <span>{plat.percentage}% of total</span>
                {plat.id === 'striver' && <span className="text-[#FF7043] font-bold">Primary</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mastery Progress Bar Banner */}
      <div className="bg-bg-surface border border-border-default rounded-lg p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-text-heading uppercase tracking-wider">
            Overall Curriculum Mastery Rate
          </span>
          <span className="font-mono text-status-success">{masteryPercentage}%</span>
        </div>
        <div className="w-full h-2 bg-border-default rounded-full overflow-hidden">
          <div
            className="h-full bg-status-success rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(34,197,94,0.4)]"
            style={{ width: `${masteryPercentage}%` }}
          />
        </div>
      </div>

      {/* Activity Heatmap */}
      <ActivityHeatmap />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Topic Breakdown Pie */}
        <div className="bg-bg-surface border border-border-default rounded-lg p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-text-heading">
            Problems by Topic Category
          </h3>
          <div className="h-64 w-full">
            {topicData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topicData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {topicData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1A1A1A',
                      borderColor: '#2A2A2A',
                      borderRadius: '8px',
                      color: '#E8E8E8',
                      fontSize: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-text-muted">
                No data available
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {topicData.slice(0, 6).map((item, idx) => (
              <div key={item.name} className="flex items-center gap-1.5 text-xs">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                <span className="text-text-secondary">{item.name}</span>
                <span className="font-mono text-text-muted">({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Breakdown Bar */}
        <div className="bg-bg-surface border border-border-default rounded-lg p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-text-heading">
            Problems by Difficulty Tier
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={difficultyData}>
                <XAxis
                  dataKey="name"
                  stroke="#555555"
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis
                  stroke="#555555"
                  fontSize={11}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{
                    backgroundColor: '#1A1A1A',
                    borderColor: '#2A2A2A',
                    borderRadius: '8px',
                    color: '#E8E8E8',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {difficultyData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
