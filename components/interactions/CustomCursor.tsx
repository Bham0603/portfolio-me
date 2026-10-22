'use client';

import React, { useEffect, useState, useRef, useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  const mqCoarse = window.matchMedia('(pointer: coarse)');
  const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  mqCoarse.addEventListener('change', callback);
  mqMotion.addEventListener('change', callback);

  return () => {
    mqCoarse.removeEventListener('change', callback);
    mqMotion.removeEventListener('change', callback);
  };
}

function getSnapshot() {
  if (typeof window === 'undefined') return false;
  const hasCoarse = window.matchMedia('(pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !hasCoarse && !prefersReduced;
}

function getServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0px) translate(-50%, -50%)`;
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    // Check hover on interactive elements
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('cursor-pointer') ||
        target.classList.contains('cursor-grab')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    // Smooth RAF loop for the trailing ring
    const updateRing = () => {
      const ease = 0.22;
      ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * ease;
      ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * ease;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0px) translate(-50%, -50%)`;
      }

      rafIdRef.current = requestAnimationFrame(updateRing);
    };

    rafIdRef.current = requestAnimationFrame(updateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Outer subtle following ring */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 rounded-full transition-[width,height,background-color,border-color] duration-150 ease-out will-change-transform ${
          isHovered
            ? 'w-10 h-10 border-2 border-[#84cc16] bg-[#84cc16]/10'
            : isClicking
            ? 'w-6 h-6 border border-slate-900 bg-slate-900/10'
            : 'w-7 h-7 border border-slate-700/40 bg-transparent'
        }`}
        style={{
          transform: 'translate3d(-100px, -100px, 0px) translate(-50%, -50%)',
        }}
      />

      {/* Inner sharp center dot */}
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 rounded-full will-change-transform transition-[transform,background-color] duration-75 ${
          isHovered ? 'w-2 h-2 bg-[#84cc16]' : 'w-1.5 h-1.5 bg-slate-900'
        }`}
        style={{
          transform: 'translate3d(-100px, -100px, 0px) translate(-50%, -50%)',
        }}
      />
    </div>
  );
}
