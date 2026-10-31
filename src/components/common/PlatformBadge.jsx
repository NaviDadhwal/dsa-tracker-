import React from 'react';
import { detectPlatform } from '@/utils';

export const PlatformBadge = ({ platform, link, size = 'sm', className = '' }) => {
  const platInfo = detectPlatform(link, platform);

  const sizeClasses = {
    xs: 'text-[9px] px-1.5 py-0.5 leading-none font-mono',
    sm: 'text-[10px] px-2 py-0.5 leading-tight font-mono',
    md: 'text-xs px-2.5 py-1 font-mono'
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-bold rounded border uppercase tracking-wider select-none transition-all ${
        sizeClasses[size] || sizeClasses.sm
      } ${className}`}
      style={{
        backgroundColor: platInfo.bgColor,
        borderColor: platInfo.borderColor,
        color: platInfo.textColor
      }}
      title={`Platform: ${platInfo.name}`}
    >
      <span
        className="w-1.5 h-1.5 rounded-full inline-block"
        style={{ backgroundColor: platInfo.color }}
      />
      {platInfo.badgeText}
    </span>
  );
};
