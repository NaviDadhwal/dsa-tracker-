import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { Badge, Button, ConfidenceStars, PlatformBadge, DeleteConfirmModal } from '@/components/common';
import { useTrackerStore } from '@/store';
import { formatDate, getPlatformActionTitle } from '@/utils';


export const DueCard = ({ question, onMarkDone }) => {
  const [showNotes, setShowNotes] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const updateQuestion = useTrackerStore((state) => state.updateQuestion);
  const deleteQuestion = useTrackerStore((state) => state.deleteQuestion);

  const handleConfidenceChange = (newRating) => {
    updateQuestion(question.id, { confidence: newRating });
  };

  const actionTitle = getPlatformActionTitle(question.link || question.platform);

  return (
    <div className="bg-bg-surface border border-border-default hover:border-border-accent hover:shadow-card-hover rounded-lg p-4 transition-all duration-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left Info */}
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <PlatformBadge platform={question.platform} link={question.link} size="xs" />
            <Badge variant={question.difficulty.toLowerCase()}>
              {question.difficulty}
            </Badge>
            <Badge variant={question.status}>
              {question.status}
            </Badge>
            {question.isOverdue && (
              <Badge variant="Overdue">
                {question.overdueDays}d overdue
              </Badge>
            )}
            <span className="font-mono text-xs text-text-muted flex items-center gap-1">
              <Clock size={12} /> Due: {formatDate(question.activeDueDate)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <h4 className="text-base font-semibold text-text-heading hover:text-white transition-colors truncate">
              {question.question}
            </h4>
            {question.link && (
              <a
                href={question.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent p-0.5 rounded transition-colors flex-shrink-0"
                title={actionTitle}
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
            <span className="bg-bg-elevated px-2 py-0.5 rounded text-text-secondary border border-border-subtle">
              {question.topic}
            </span>
            {question.pattern && (
              <span className="text-text-muted font-mono truncate max-w-xs">
                Pattern: {question.pattern}
              </span>
            )}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-border-subtle">
          <div className="flex flex-col items-start md:items-end">
            <span className="text-[10px] uppercase tracking-wider text-text-muted font-semibold">
              Confidence
            </span>
            <ConfidenceStars
              value={question.confidence || 3}
              onChange={handleConfidenceChange}
              size={15}
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              onClick={() => onMarkDone(question)}
              size="sm"
              icon={CheckCircle}
              className="whitespace-nowrap font-semibold"
            >
              Mark Done
            </Button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="p-1.5 text-text-muted hover:text-status-danger hover:bg-bg-elevated rounded-md transition-colors border border-transparent hover:border-status-danger/20"
              title="Delete Question"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Notes Toggle / Content */}
      {question.notes && (
        <div className="mt-3 pt-3 border-t border-border-subtle">
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="text-xs text-text-secondary hover:text-text-primary flex items-center gap-1.5 transition-colors font-medium"
          >
            {showNotes ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {showNotes ? 'Hide approach notes' : 'View approach notes'}
          </button>

          {showNotes && (
            <div className="mt-2 p-3 bg-bg-input border border-border-subtle rounded-md text-xs text-text-primary font-mono leading-relaxed whitespace-pre-wrap animate-fade-in">
              {question.notes}
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        itemName={question.question}
        onConfirm={() => {
          deleteQuestion(question.id);
          setShowDeleteModal(false);
        }}
      />
    </div>
  );
};
