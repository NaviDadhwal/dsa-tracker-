import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Modal, Button, ConfidenceStars } from '@/components/common';
import { getTodayString } from '@/utils';
import { useTrackerStore } from '@/store';


export const MarkDoneModal = ({ isOpen, onClose, question }) => {
  const [doneDate, setDoneDate] = useState(getTodayString());
  const [confidence, setConfidence] = useState(3);
  const markRevisionDone = useTrackerStore((state) => state.markRevisionDone);

  useEffect(() => {
    if (question) {
      setDoneDate(getTodayString());
      setConfidence(question.confidence || 3);
    }
  }, [question]);

  if (!question) return null;

  const currentRevisionNumber = question.currentDueRevision || (question.rev1Done ? (question.rev2Done ? 3 : 2) : 1);

  const handleConfirm = () => {
    const isMastered = markRevisionDone(question.id, doneDate, confidence);
    
    if (isMastered || currentRevisionNumber === 3) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Confirm Revision ${currentRevisionNumber} Completion`}
    >
      <div className="space-y-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Problem
          </span>
          <p className="text-sm font-bold text-text-heading mt-0.5">{question.question}</p>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5">
            Completion Date
          </label>
          <input
            type="date"
            value={doneDate}
            onChange={(e) => setDoneDate(e.target.value)}
            className="w-full bg-bg-input border border-border-default rounded-md px-3 py-2 text-sm text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none font-mono"
          />
          <p className="text-[11px] text-text-muted mt-1">
            Next revision will automatically be scheduled from this date.
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5">
            Updated Confidence Rating
          </label>
          <div className="flex items-center gap-3">
            <ConfidenceStars value={confidence} onChange={setConfidence} size={20} />
            <span className="font-mono text-xs font-bold text-text-heading">
              {confidence} / 5
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-border-subtle">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="md" onClick={handleConfirm}>
            Confirm Revision {currentRevisionNumber} Done
          </Button>
        </div>
      </div>
    </Modal>
  );
};
