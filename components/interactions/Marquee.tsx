'use client';

import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: 'normal' | 'fast';
  reverse?: boolean;
  className?: string;
}

export function Marquee({
  children,
  speed = 'normal',
  reverse = false,
  className = '',
}: MarqueeProps) {
  const animClass = reverse
    ? 'animate-marquee-reverse'
    : speed === 'fast'
    ? 'animate-marquee-fast'
    : 'animate-marquee';

  return (
    <div className={`overflow-hidden select-none flex ${className}`}>
      <div className={animClass}>
        <div className="flex items-center shrink-0">{children}</div>
        <div className="flex items-center shrink-0">{children}</div>
      </div>
    </div>
  );
}
