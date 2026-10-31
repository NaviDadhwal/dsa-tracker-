import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useTrackerStore } from '../../store/useTrackerStore';

export const Toast = () => {
  const toast = useTrackerStore((state) => state.toast);
  const setToast = useTrackerStore((state) => state.setToast);

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-status-success flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-status-danger flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-accent flex-shrink-0" />
  };

  const borders = {
    success: 'border-l-4 border-l-status-success',
    error: 'border-l-4 border-l-status-danger',
    info: 'border-l-4 border-l-accent'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-in-right max-w-sm w-full">
      <div
        className={`bg-bg-elevated border border-border-default ${borders[toast.type] || borders.info} rounded-lg p-3.5 shadow-2xl flex items-center justify-between gap-3`}
      >
        <div className="flex items-center gap-3">
          {icons[toast.type] || icons.info}
          <p className="text-sm text-text-primary font-medium">{toast.message}</p>
        </div>
        <button
          onClick={() => setToast(null)}
          className="text-text-muted hover:text-text-primary p-1 rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
