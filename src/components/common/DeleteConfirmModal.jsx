import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';

export const DeleteConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Delete Problem',
  itemName = '',
  message = null,
  confirmText = 'Delete Problem',
  loading = false
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-3.5 bg-status-danger-dim border border-status-danger/30 rounded-lg text-status-danger">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5 text-status-danger" />
          <div className="text-xs space-y-1 text-text-secondary leading-relaxed">
            <p className="font-semibold text-text-heading">
              This action cannot be undone.
            </p>
            <div>
              {message ? (
                <p>{message}</p>
              ) : (
                <p>
                  Are you sure you want to delete{' '}
                  <span className="font-bold text-text-heading font-mono">
                    "{itemName}"
                  </span>
                  ? All scheduled retention intervals, approach notes, and revision data will be removed.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-border-subtle">
          <Button variant="secondary" size="md" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="md"
            icon={Trash2}
            onClick={onConfirm}
            disabled={loading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
