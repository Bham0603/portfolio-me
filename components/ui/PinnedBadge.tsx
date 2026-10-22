'use client';

import React from 'react';
import { Paperclip } from './Doodles';

interface PinnedBadgeProps {
  label: string;
  icon?: React.ReactNode;
  rotation?: number;
  clipColor?: string;
  className?: string;
}

export function PinnedBadge({
  label,
  icon,
  rotation = -4,
  clipColor = '#3b82f6',
  className = ''
}: PinnedBadgeProps) {
  return (
    <div
      className={`relative inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#dbeafe] text-[#1e3a8a] text-xs md:text-sm font-semibold tracking-wide shadow-sm select-none transition-transform hover:scale-105 ${className}`}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Paperclip attached at top corner */}
      <div className="absolute -top-3.5 left-2 pointer-events-none z-10">
        <Paperclip className="w-4 h-7" color={clipColor} />
      </div>

      {/* Circle Icon Badge */}
      {icon && (
        <span className="w-5 h-5 rounded-full bg-[#3b82f6] text-white flex items-center justify-center text-[10px] ml-1 shadow-xs">
          {icon}
        </span>
      )}

      {/* Label Text */}
      <span className="font-display font-medium text-slate-900 tracking-tight">{label}</span>
    </div>
  );
}
