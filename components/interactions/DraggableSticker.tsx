'use client';

import React, { useRef, useState } from 'react';
import { Paperclip } from '@/components/ui/Doodles';

interface DraggableStickerProps {
  label: string;
  icon?: React.ReactNode;
  initialRotation?: number;
  bgColor?: string;
  textColor?: string;
  badgeBg?: string;
  clipColor?: string;
  className?: string;
}

export function DraggableSticker({
  label,
  icon,
  initialRotation = -6,
  bgColor = '#ffffff',
  textColor = '#0f172a',
  badgeBg = '#a855f7',
  clipColor = '#a855f7',
  className = '',
}: DraggableStickerProps) {
  const stickerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [tilt, setTilt] = useState(initialRotation);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, origX: 0, origY: 0 });
  const hasMovedRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    // Only drag with primary mouse button or touch
    if (e.button !== 0) return;

    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      origX: position.x,
      origY: position.y,
    };

    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragStartRef.current.mouseX;
    const deltaY = e.clientY - dragStartRef.current.mouseY;

    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
      hasMovedRef.current = true;
    }

    // Dynamic tilt based on horizontal drag speed
    const dynamicTilt = initialRotation + Math.max(-15, Math.min(15, deltaX * 0.15));
    setTilt(dynamicTilt);

    // Bound position to roughly within 250px of origin
    const boundedX = Math.max(-250, Math.min(250, dragStartRef.current.origX + deltaX));
    const boundedY = Math.max(-250, Math.min(250, dragStartRef.current.origY + deltaY));

    setPosition({ x: boundedX, y: boundedY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    // Settle back to slightly relaxed tilt
    setTilt(initialRotation);
  };

  return (
    <div
      ref={stickerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg shadow-md select-none touch-none transition-shadow ${
        isDragging ? 'cursor-grabbing shadow-xl z-50 scale-105' : 'cursor-grab hover:shadow-lg z-20'
      } ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        transform: `translate3d(${position.x}px, ${position.y}px, 0px) rotate(${tilt}deg)`,
        transition: isDragging ? 'box-shadow 0.1s ease, transform 0.05s ease' : 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.2s ease',
      }}
    >
      {/* Paperclip Graphic pinned on top left */}
      <div className="absolute -top-3 left-3 pointer-events-none z-10 drop-shadow-xs">
        <Paperclip className="w-4 h-7" color={clipColor} />
      </div>

      {/* Circle Icon Badge */}
      {icon && (
        <span
          className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs shadow-xs ml-1 shrink-0"
          style={{ backgroundColor: badgeBg }}
        >
          {icon}
        </span>
      )}

      {/* Label */}
      <span className="font-display font-semibold text-xs md:text-sm tracking-tight whitespace-nowrap">
        {label}
      </span>

      {/* Folded / shaded corner accent at top right */}
      <div
        className="absolute top-0 right-0 w-2 h-2 rounded-tr-lg"
        style={{
          background: 'linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.15) 50%)',
        }}
      />
    </div>
  );
}
