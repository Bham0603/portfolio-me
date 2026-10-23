'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CartoonEyesProps {
  className?: string;
  isHovered?: boolean;
}

export function CartoonEyes({ className = '' }: CartoonEyesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: -1, y: 1 });
  const [isBlinking, setIsBlinking] = useState(false);
  const reducedMotionRef = useRef(false);
  const isTouchRef = useRef(false);

  useEffect(() => {
    // Detect reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMotionChange);

    // Detect touch device
    const onTouch = () => {
      isTouchRef.current = true;
    };
    window.addEventListener('touchstart', onTouch, { once: true, passive: true });

    // Subtle natural blinking
    let blinkTimer: NodeJS.Timeout;
    const scheduleBlink = () => {
      const delay = 3000 + Math.random() * 4000;
      blinkTimer = setTimeout(() => {
        if (!reducedMotionRef.current) {
          setIsBlinking(true);
          setTimeout(() => {
            setIsBlinking(false);
            scheduleBlink();
          }, 140);
        } else {
          scheduleBlink();
        }
      }, delay);
    };
    scheduleBlink();

    // Mouse movement tracker
    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotionRef.current || isTouchRef.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width / 2;
      const eyeCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      const dist = Math.hypot(dx, dy) || 1;

      // Maximum travel ranges to stay clamped inside the vertical capsule
      const maxRangeX = 3.8;
      const maxRangeY = 6.0;

      const normX = dx / dist;
      const normY = dy / dist;
      const intensity = Math.min(dist / 280, 1);

      setPupilOffset({
        x: normX * maxRangeX * intensity,
        y: normY * maxRangeY * intensity,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', onTouch);
      mq.removeEventListener('change', onMotionChange);
      clearTimeout(blinkTimer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`inline-flex items-center gap-[2.5px] select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Left Eyeball */}
      <div
        className="relative bg-white rounded-full flex items-center justify-center overflow-hidden shadow-xs transition-all duration-100 ease-out"
        style={{
          width: '20px',
          height: isBlinking ? '2.5px' : '34px',
          boxShadow: '0 1.5px 3px rgba(0,0,0,0.18)',
        }}
      >
        {!isBlinking && (
          <div
            className="rounded-full bg-black relative flex items-start justify-end transition-transform duration-75 ease-out"
            style={{
              width: '10.5px',
              height: '16.5px',
              transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
            }}
          >
            {/* Pupil Glint Highlight */}
            <div className="w-1.5 h-1.5 bg-white rounded-full mr-1 mt-1 opacity-95" />
          </div>
        )}
      </div>

      {/* Right Eyeball */}
      <div
        className="relative bg-white rounded-full flex items-center justify-center overflow-hidden shadow-xs transition-all duration-100 ease-out"
        style={{
          width: '20px',
          height: isBlinking ? '2.5px' : '34px',
          boxShadow: '0 1.5px 3px rgba(0,0,0,0.18)',
        }}
      >
        {!isBlinking && (
          <div
            className="rounded-full bg-black relative flex items-start justify-end transition-transform duration-75 ease-out"
            style={{
              width: '10.5px',
              height: '16.5px',
              transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
            }}
          >
            {/* Pupil Glint Highlight */}
            <div className="w-1.5 h-1.5 bg-white rounded-full mr-1 mt-1 opacity-95" />
          </div>
        )}
      </div>
    </div>
  );
}
