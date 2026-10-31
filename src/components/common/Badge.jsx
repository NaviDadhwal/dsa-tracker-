import React from 'react';

export const Badge = ({ children, variant = 'default', size = 'sm', className = '' }) => {
  const base =
    'inline-flex items-center gap-1 font-semibold uppercase tracking-wider rounded-full select-none';

  const sizes = {
    xs: 'text-[10px] px-2 py-0.5',
    sm: 'text-[11px] px-2.5 py-0.5'
  };

  const variants = {
    // Difficulties
    easy: 'bg-status-success-dim text-status-success border border-status-success/20',
    medium: 'bg-status-warning-dim text-status-warning border border-status-warning/20',
    hard: 'bg-status-danger-dim text-status-danger border border-status-danger/20',

    // Statuses
    'Rev 1 Due': 'bg-status-warning-dim text-status-warning border border-status-warning/30',
    'Rev 2 Due': 'bg-status-pending-dim text-status-pending border border-status-pending/30',
    'Rev 3 Due': 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30',
    'Overdue': 'bg-status-danger-dim text-status-danger border border-status-danger/30 font-bold',
    'Pending': 'bg-[#1F1F1F] text-text-secondary border border-border-default',
    'Mastered': 'bg-status-success-dim text-status-success border border-status-success/30',
    
    // Default tag
    default: 'bg-bg-elevated text-text-secondary border border-border-subtle'
  };

  const selectedVariant = variants[variant] || variants.default;

  return (
    <span className={`${base} ${sizes[size]} ${selectedVariant} ${className}`}>
      {children}
    </span>
  );
};
