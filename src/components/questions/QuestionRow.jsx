import React from 'react';
import { ExternalLink, Edit2, Trash2, CheckCircle2 } from 'lucide-react';
import { Badge, ProgressBar, ConfidenceStars, PlatformBadge } from '@/components/common';
import { formatDate, getPlatformActionTitle } from '@/utils';
import { useTrackerStore } from '@/store';


export const QuestionRow = ({
  question,
  index,
  onEdit,
  onMarkDone,
  onDelete
}) => {
  const selectedIds = useTrackerStore((state) => state.selectedQuestionIds);
  const toggleSelect = useTrackerStore((state) => state.toggleSelectQuestion);
  const deleteQuestion = useTrackerStore((state) => state.deleteQuestion);

  const isSelected = selectedIds.includes(question.id);

  const handleDelete = () => {
    if (onDelete) {
      onDelete(question);
    } else {
      deleteQuestion(question.id);
    }
  };

  const actionTitle = getPlatformActionTitle(question.link || question.platform);

  return (
    <tr
      className={`border-b border-border-subtle hover:bg-bg-elevated/60 transition-colors ${
        isSelected ? 'bg-accent/5' : ''
      }`}
    >
      {/* Checkbox */}
      <td className="p-3 pl-4 w-10">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => toggleSelect(question.id)}
          className="w-4 h-4 rounded bg-bg-input border-border-default text-accent focus:ring-0 focus:ring-offset-0 cursor-pointer accent-accent"
        />
      </td>

      {/* # Index */}
      <td className="p-3 font-mono text-xs text-text-muted w-12 text-center">
        {index + 1}
      </td>

      {/* Question + Platform + Link */}
      <td className="p-3 min-w-[220px]">
        <div className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <PlatformBadge
            platform={question.platform}
            link={question.link}
            size="xs"
            className="flex-shrink-0"
          />
          <span className="text-xs font-semibold text-text-heading hover:text-white transition-colors truncate">
            {question.question}
          </span>
          {question.link && (
            <a
              href={question.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent p-0.5 rounded transition-colors flex-shrink-0"
              title={actionTitle}
            >
              <ExternalLink size={12} />
            </a>
          )}
        </div>
        {question.pattern && (
          <span className="text-[11px] text-text-muted truncate block max-w-xs font-mono mt-0.5">
            {question.pattern}
          </span>
        )}
      </td>

      {/* Topic */}
      <td className="p-3 text-xs whitespace-nowrap">
        <span className="bg-bg-input px-2 py-0.5 rounded text-text-secondary border border-border-subtle">
          {question.topic}
        </span>
      </td>

      {/* Difficulty */}
      <td className="p-3 whitespace-nowrap">
        <Badge variant={question.difficulty.toLowerCase()} size="xs">
          {question.difficulty}
        </Badge>
      </td>

      {/* Date Solved */}
      <td className="p-3 font-mono text-xs text-text-muted whitespace-nowrap">
        {formatDate(question.dateSolved)}
      </td>

      {/* Revision Progress */}
      <td className="p-3 min-w-[130px]">
        <ProgressBar completedCount={question.completedCount} />
      </td>

      {/* Status */}
      <td className="p-3 whitespace-nowrap">
        <Badge variant={question.status} size="xs">
          {question.status}
        </Badge>
        {question.isOverdue && (
          <span className="block text-[10px] text-status-danger font-mono font-bold mt-0.5">
            {question.overdueDays}d late
          </span>
        )}
      </td>

      {/* Confidence */}
      <td className="p-3 whitespace-nowrap">
        <ConfidenceStars value={question.confidence || 3} readOnly size={13} />
      </td>

      {/* Actions */}
      <td className="p-3 pr-4 text-right whitespace-nowrap">
        <div className="flex items-center justify-end gap-1">
          {question.status !== 'Mastered' && (
            <button
              onClick={() => onMarkDone(question)}
              className="p-1 text-text-muted hover:text-accent hover:bg-bg-elevated rounded transition-colors"
              title="Mark Next Revision Done"
            >
              <CheckCircle2 size={15} />
            </button>
          )}
          <button
            onClick={() => onEdit(question)}
            className="p-1 text-text-muted hover:text-text-primary hover:bg-bg-elevated rounded transition-colors"
            title="Edit Question"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={handleDelete}
            className="p-1 text-text-muted hover:text-status-danger hover:bg-bg-elevated rounded transition-colors"
            title="Delete Question"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
};
