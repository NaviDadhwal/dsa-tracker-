import React from 'react';
import { CheckCheck, Trash2, X } from 'lucide-react';
import { Button } from '@/components/common';
import { useTrackerStore } from '@/store';


export const BulkActionBar = ({ onBulkMarkDone, onBulkDelete }) => {
  const selectedIds = useTrackerStore((state) => state.selectedQuestionIds);
  const clearSelection = useTrackerStore((state) => state.clearSelection);
  const bulkDelete = useTrackerStore((state) => state.bulkDelete);

  if (selectedIds.length === 0) return null;

  const handleDelete = () => {
    if (onBulkDelete) {
      onBulkDelete();
    } else if (window.confirm(`Are you sure you want to delete ${selectedIds.length} selected questions?`)) {
      bulkDelete(selectedIds);
    }
  };

  return (
    <div className="bg-bg-elevated border border-accent/40 rounded-lg p-2.5 px-4 flex items-center justify-between shadow-2xl animate-fade-in">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded">
          {selectedIds.length} Selected
        </span>
        <button
          onClick={clearSelection}
          className="text-xs text-text-muted hover:text-text-primary flex items-center gap-1 transition-colors"
        >
          <X size={12} /> Clear
        </button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={() => onBulkMarkDone(selectedIds)}
          size="sm"
          variant="primary"
          icon={CheckCheck}
        >
          Mark Next Rev Done
        </Button>
        <Button
          onClick={handleDelete}
          size="sm"
          variant="danger"
          icon={Trash2}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};
