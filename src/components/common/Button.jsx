import React from 'react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  disabled = false,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center font-medium rounded-md transition-all duration-150 focus:outline-none select-none disabled:opacity-50 disabled:cursor-not-allowed';

  const sizes = {
    sm: 'text-xs px-2.5 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
    icon: 'p-2 w-9 h-9'
  };

  const variants = {
    primary:
      'bg-accent hover:bg-accent-hover text-bg-base font-semibold shadow-btn-glow active:scale-[0.98]',
    secondary:
      'bg-transparent hover:bg-bg-elevated text-text-primary border border-border-default hover:border-border-strong active:scale-[0.98]',
    ghost:
      'bg-transparent hover:bg-bg-elevated text-text-secondary hover:text-text-primary',
    danger:
      'bg-status-danger-dim text-status-danger border border-status-danger/30 hover:bg-status-danger hover:text-white',
    accentGhost:
      'bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20'
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />}
      {children}
    </button>
  );
};
