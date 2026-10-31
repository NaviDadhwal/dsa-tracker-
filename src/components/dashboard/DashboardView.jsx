import React, { useState } from 'react';
import { CalendarCheck, Plus, Sparkles } from 'lucide-react';
import { StatCards, OverdueBanner, DueCard, MarkDoneModal } from '@/components/dashboard';
import { Button } from '@/components/common';
import { useEvaluatedQuestions } from '@/store';

export const DashboardView = ({ onOpenAddModal }) => {
  const [selectedQuestionForDone, setSelectedQuestionForDone] = useState(null);
  const questions = useEvaluatedQuestions();

  const dueQuestions = questions.filter((q) => q.status.includes('Due'));

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      {/* Stat Cards Overview */}
      <StatCards />

      {/* Overdue Warning Alert */}
      <OverdueBanner />

      {/* Due Today Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-text-heading">
              Revisions Due Today
            </h2>
            <span className="font-mono text-xs text-text-muted">
              ({dueQuestions.length})
            </span>
          </div>
          {dueQuestions.length > 0 && (
            <span className="text-xs text-text-muted">
              Target: solve within 20 mins without looking at notes
            </span>
          )}
        </div>

        {dueQuestions.length > 0 ? (
          <div className="space-y-3">
            {dueQuestions.map((question) => (
              <DueCard
                key={question.id}
                question={question}
                onMarkDone={(q) => setSelectedQuestionForDone(q)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-bg-surface border border-border-default rounded-lg p-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-status-success-dim border border-status-success/20 flex items-center justify-center mx-auto text-status-success">
              <Sparkles size={24} />
            </div>
            <h3 className="text-base font-bold text-text-heading">
              You are completely caught up! 🎉
            </h3>
            <p className="text-xs text-text-secondary max-w-md mx-auto">
              No revisions are due today. Add a new solved problem or check the All Questions tab to inspect upcoming retention dates.
            </p>
            <div className="pt-2">
              <Button onClick={onOpenAddModal} size="sm" icon={Plus}>
                Add Solved Problem
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Modal for marking revision complete */}
      <MarkDoneModal
        isOpen={!!selectedQuestionForDone}
        onClose={() => setSelectedQuestionForDone(null)}
        question={selectedQuestionForDone}
      />
    </div>
  );
};
