import React, { useState } from 'react';
import { ArrowUpDown, HelpCircle, Plus } from 'lucide-react';
import { QuestionRow, QuestionFilters, BulkActionBar } from '@/components/questions';
import { Button, DeleteConfirmModal } from '@/components/common';
import { MarkDoneModal } from '@/components/dashboard';
import { useEvaluatedQuestions, useTrackerStore } from '@/store';


export const QuestionTable = ({ onOpenAddModal, onEditQuestion }) => {
  const [sortField, setSortField] = useState('dateSolved');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedQuestionForDone, setSelectedQuestionForDone] = useState(null);
  const [questionToDelete, setQuestionToDelete] = useState(null);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);

  const questions = useEvaluatedQuestions();
  const searchQuery = useTrackerStore((state) => state.searchQuery);
  const selectedTopic = useTrackerStore((state) => state.selectedTopic);
  const selectedDifficulty = useTrackerStore((state) => state.selectedDifficulty);
  const selectedStatus = useTrackerStore((state) => state.selectedStatus);
  const selectedPlatform = useTrackerStore((state) => state.selectedPlatform);
  const selectedIds = useTrackerStore((state) => state.selectedQuestionIds);
  const selectAll = useTrackerStore((state) => state.selectAllQuestions);
  const clearSelection = useTrackerStore((state) => state.clearSelection);
  const bulkMarkDone = useTrackerStore((state) => state.bulkMarkDone);
  const bulkDelete = useTrackerStore((state) => state.bulkDelete);
  const deleteQuestion = useTrackerStore((state) => state.deleteQuestion);

  // Filter pipeline
  const filtered = questions.filter((q) => {
    // Search query matches name, pattern, notes, topic, or platform
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchName = q.question.toLowerCase().includes(query);
      const matchPattern = (q.pattern || '').toLowerCase().includes(query);
      const matchNotes = (q.notes || '').toLowerCase().includes(query);
      const matchTopic = (q.topic || '').toLowerCase().includes(query);
      const matchPlatform = (q.platform || '').toLowerCase().includes(query);
      if (!matchName && !matchPattern && !matchNotes && !matchTopic && !matchPlatform) return false;
    }

    // Platform filter
    if (selectedPlatform !== 'All' && q.platform !== selectedPlatform) {
      return false;
    }

    // Topic filter
    if (selectedTopic !== 'All' && q.topic !== selectedTopic) {
      return false;
    }

    // Difficulty filter
    if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) {
      return false;
    }

    // Status filter
    if (selectedStatus === 'Due' && !q.status.includes('Due')) return false;
    if (selectedStatus === 'Overdue' && !q.isOverdue) return false;
    if (selectedStatus === 'Pending' && !q.status.includes('Pending')) return false;
    if (selectedStatus === 'Mastered' && q.status !== 'Mastered') return false;

    return true;
  });

  // Sort pipeline
  const sorted = [...filtered].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (sortField === 'question') {
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }

    if (sortField === 'dateSolved') {
      return sortAsc
        ? new Date(valA) - new Date(valB)
        : new Date(valB) - new Date(valA);
    }

    if (sortField === 'progress') {
      return sortAsc
        ? a.completedCount - b.completedCount
        : b.completedCount - a.completedCount;
    }

    if (sortField === 'confidence') {
      return sortAsc
        ? (a.confidence || 0) - (b.confidence || 0)
        : (b.confidence || 0) - (a.confidence || 0);
    }

    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      selectAll(sorted.map((q) => q.id));
    } else {
      clearSelection();
    }
  };

  const isAllSelected = sorted.length > 0 && sorted.every((q) => selectedIds.includes(q.id));

  return (
    <div className="space-y-4 max-w-7xl mx-auto animate-fade-in">
      {/* Filters & Search Toolbar */}
      <QuestionFilters />

      {/* Bulk Action Bar */}
      <BulkActionBar
        onBulkMarkDone={(ids) => {
          bulkMarkDone(ids);
        }}
        onBulkDelete={() => setIsBulkDeleting(true)}
      />

      {/* Table Container */}
      <div className="bg-bg-surface border border-border-default rounded-lg overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-elevated border-b border-border-subtle text-[11px] font-bold text-text-muted uppercase tracking-wider">
                <th className="p-3 pl-4 w-10">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded bg-bg-input border-border-default text-accent focus:ring-0 focus:ring-offset-0 cursor-pointer accent-accent"
                  />
                </th>
                <th className="p-3 w-12 text-center">#</th>
                <th
                  onClick={() => handleSort('question')}
                  className="p-3 cursor-pointer hover:text-text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Question & Platform
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="p-3">Topic</th>
                <th className="p-3">Difficulty</th>
                <th
                  onClick={() => handleSort('dateSolved')}
                  className="p-3 cursor-pointer hover:text-text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Solved
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('progress')}
                  className="p-3 cursor-pointer hover:text-text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Retention Progress
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="p-3">Status</th>
                <th
                  onClick={() => handleSort('confidence')}
                  className="p-3 cursor-pointer hover:text-text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Confidence
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="p-3 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.length > 0 ? (
                sorted.map((question, idx) => (
                  <QuestionRow
                    key={question.id}
                    question={question}
                    index={idx}
                    onEdit={onEditQuestion}
                    onMarkDone={(q) => setSelectedQuestionForDone(q)}
                    onDelete={(q) => setQuestionToDelete(q)}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="p-12 text-center">
                    <div className="space-y-3">
                      <HelpCircle size={32} className="mx-auto text-text-muted" />
                      <p className="text-sm font-semibold text-text-heading">
                        No questions matching the selected filters
                      </p>
                      <p className="text-xs text-text-muted max-w-sm mx-auto">
                        Try clearing your search query or reset dropdown filters to see all problems.
                      </p>
                      <Button onClick={onOpenAddModal} size="sm" icon={Plus}>
                        Add New Question
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mark Done Modal */}
      <MarkDoneModal
        isOpen={!!selectedQuestionForDone}
        onClose={() => setSelectedQuestionForDone(null)}
        question={selectedQuestionForDone}
      />

      {/* Delete Single Question Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!questionToDelete}
        onClose={() => setQuestionToDelete(null)}
        itemName={questionToDelete?.question || ''}
        onConfirm={() => {
          if (questionToDelete) {
            deleteQuestion(questionToDelete.id);
            setQuestionToDelete(null);
          }
        }}
      />

      {/* Bulk Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isBulkDeleting}
        onClose={() => setIsBulkDeleting(false)}
        title="Delete Selected Problems"
        confirmText={`Delete ${selectedIds.length} Problems`}
        message={`Are you sure you want to delete all ${selectedIds.length} selected questions? This will wipe their retention schedules and notes.`}
        onConfirm={() => {
          bulkDelete(selectedIds);
          setIsBulkDeleting(false);
        }}
      />
    </div>
  );
};
