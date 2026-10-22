'use client';

import React, { useEffect, useRef, useState } from 'react';

interface EyeFollowerProps {
  className?: string;
  eyeRadius?: number;
  pupilRadius?: number;
  gap?: number;
  scleraColor?: string;
  pupilColor?: string;
}

export function EyeFollower({
  className = '',
  eyeRadius = 38,
  pupilRadius = 15,
  gap = 70,
  scleraColor = '#ffffff',
  pupilColor = '#000000',
}: EyeFollowerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ left: { x: 0, y: 0 }, right: { x: 0, y: 0 } });
  const [isBlinking, setIsBlinking] = useState(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    // Check reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMotionChange);

    // Blinking timer
    let blinkTimeout: NodeJS.Timeout;
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
        const nextBlink = 3000 + Math.random() * 4000;
        blinkTimeout = setTimeout(triggerBlink, nextBlink);
      }, 150);
    };

    blinkTimeout = setTimeout(triggerBlink, 3000);

    // Pointer move listener
    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotionRef.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const containerCenterX = rect.left + rect.width / 2;
      const containerCenterY = rect.top + rect.height / 2;

      const leftEyeCenterX = containerCenterX - gap / 2;
      const rightEyeCenterX = containerCenterX + gap / 2;
      const eyesCenterY = containerCenterY;

      const maxOffset = Math.max(0, eyeRadius - pupilRadius - 4);

      // Left eye calculation
      const dxL = e.clientX - leftEyeCenterX;
      const dyL = e.clientY - eyesCenterY;
      const distL = Math.hypot(dxL, dyL) || 1;
      const scaleL = Math.min(maxOffset, distL) / distL;

      // Right eye calculation
      const dxR = e.clientX - rightEyeCenterX;
      const dyR = e.clientY - eyesCenterY;
      const distR = Math.hypot(dxR, dyR) || 1;
      const scaleR = Math.min(maxOffset, distR) / distR;

      setPupilOffset({
        left: { x: dxL * scaleL, y: dyL * scaleR },
        right: { x: dxR * scaleR, y: dyR * scaleR }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      mq.removeEventListener('change', onMotionChange);
      clearTimeout(blinkTimeout);
    };
  }, [eyeRadius, pupilRadius, gap]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center select-none pointer-events-auto ${className}`}
      style={{
        width: `${gap + eyeRadius * 2}px`,
        height: `${eyeRadius * 2}px`,
      }}
      aria-hidden="true"
    >
      {/* Left Eye */}
      <div
        className="relative flex items-center justify-center rounded-full shadow-md overflow-hidden transition-all duration-75"
        style={{
          width: `${eyeRadius * 2}px`,
          height: isBlinking ? '4px' : `${eyeRadius * 2}px`,
          backgroundColor: scleraColor,
          marginRight: `${gap - eyeRadius * 2}px`,
          border: '1.5px solid rgba(0,0,0,0.08)'
        }}
      >
        {!isBlinking && (
          <div
            className="rounded-full transition-transform duration-75 ease-out"
            style={{
              width: `${pupilRadius * 2}px`,
              height: `${pupilRadius * 2}px`,
              backgroundColor: pupilColor,
              transform: `translate(${pupilOffset.left.x}px, ${pupilOffset.left.y}px)`,
            }}
          >
            {/* Pupil Glint */}
            <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 ml-1 opacity-80" />
          </div>
        )}
      </div>

      {/* Right Eye */}
      <div
        className="relative flex items-center justify-center rounded-full shadow-md overflow-hidden transition-all duration-75"
        style={{
          width: `${eyeRadius * 2}px`,
          height: isBlinking ? '4px' : `${eyeRadius * 2}px`,
          backgroundColor: scleraColor,
          border: '1.5px solid rgba(0,0,0,0.08)'
        }}
      >
        {!isBlinking && (
          <div
            className="rounded-full transition-transform duration-75 ease-out"
            style={{
              width: `${pupilRadius * 2}px`,
              height: `${pupilRadius * 2}px`,
              backgroundColor: pupilColor,
              transform: `translate(${pupilOffset.right.x}px, ${pupilOffset.right.y}px)`,
            }}
          >
            {/* Pupil Glint */}
            <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 ml-1 opacity-80" />
          </div>
        )}
      </div>
    </div>
  );
}
