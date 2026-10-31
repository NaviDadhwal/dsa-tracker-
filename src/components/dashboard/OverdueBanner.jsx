import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useEvaluatedQuestions } from '@/store';


export const OverdueBanner = () => {
  const questions = useEvaluatedQuestions();
  const overdueQuestions = questions.filter((q) => q.isOverdue);

  if (overdueQuestions.length === 0) return null;

  return (
    <div className="bg-status-danger-dim border-l-4 border-l-status-danger rounded-r-lg p-3.5 flex items-center justify-between gap-3 animate-fade-in">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-status-danger flex-shrink-0" />
        <div>
          <p className="text-xs font-bold text-status-danger uppercase tracking-wider">
            {overdueQuestions.length} Overdue Revision{overdueQuestions.length > 1 ? 's' : ''} Pending
          </p>
          <p className="text-xs text-text-secondary mt-0.5">
            Retention drops exponentially after scheduled intervals. Code without notes first, then verify!
          </p>
        </div>
      </div>
    </div>
  );
};
