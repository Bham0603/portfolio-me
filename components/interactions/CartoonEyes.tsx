'use client';

import React, { useEffect, useRef } from 'react';

interface CartoonEyesProps {
  className?: string;
  mode?: 'cursor' | 'static';
  heroId?: string;
}

export function CartoonEyes({
  className = '',
  mode = 'cursor',
  heroId = 'hero',
}: CartoonEyesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftEyeballRef = useRef<HTMLDivElement>(null);
  const rightEyeballRef = useRef<HTMLDivElement>(null);
  const leftPupilRef = useRef<HTMLDivElement>(null);
  const rightPupilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check reduced motion preference
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mqMotion.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    mqMotion.addEventListener('change', onMotionChange);

    // Only hide if the device is exclusively touch-based (no fine pointer/mouse)
    const mqTouchOnly = window.matchMedia('(pointer: coarse) and not (pointer: fine)');
    if (mqTouchOnly.matches && mode === 'cursor' && containerRef.current) {
      containerRef.current.style.display = 'none';
      return;
    }

    // Blink timer setup
    let blinkTimer: ReturnType<typeof setTimeout> | null = null;
    let blinkResetTimer: ReturnType<typeof setTimeout> | null = null;

    const scheduleBlink = () => {
      const delay = 3200 + Math.random() * 3800;
      blinkTimer = setTimeout(() => {
        if (!prefersReducedMotion) {
          if (leftEyeballRef.current) leftEyeballRef.current.style.transform = 'scaleY(0.08)';
          if (rightEyeballRef.current) rightEyeballRef.current.style.transform = 'scaleY(0.08)';

          blinkResetTimer = setTimeout(() => {
            if (leftEyeballRef.current) leftEyeballRef.current.style.transform = 'scaleY(1)';
            if (rightEyeballRef.current) rightEyeballRef.current.style.transform = 'scaleY(1)';
            scheduleBlink();
          }, 125);
        } else {
          scheduleBlink();
        }
      }, delay);
    };
    scheduleBlink();

    // ==========================================
    // Cursor Follower Mode Implementation
    // ==========================================
    if (mode === 'cursor') {
      const currentPos = { x: -100, y: -100 };
      const velocity = { x: 0, y: 0 };
      const mousePos = { x: -100, y: -100 };
      const currentPupilL = { x: 0, y: 0 };
      const currentPupilR = { x: 0, y: 0 };
      let currentOpacity = 0;
      let targetOpacity = 0;
      let isInitialized = false;
      let isHoveringHero = false;
      let animFrameId: number | null = null;
      let lastTime = performance.now();

      // Spring parameters: buttery fluid motion with subtle, natural trailing inertia
      const stiffness = 180;
      const damping = 22;
      const mass = 0.35;

      const eyeWidth = 47;
      const eyeHeight = 35;

      const getHeroElement = () => document.getElementById(heroId);

      const startAnimationLoop = () => {
        if (animFrameId === null) {
          lastTime = performance.now();
          animFrameId = requestAnimationFrame(animate);
        }
      };

      const animate = (now: number) => {
        const rawDt = (now - lastTime) / 1000;
        lastTime = now;
        // Clamp dt between 0.001s and 0.033s to prevent physics instability
        const dt = Math.min(Math.max(rawDt, 0.001), 0.033);

        const heroEl = getHeroElement();
        const heroRect = heroEl
          ? heroEl.getBoundingClientRect()
          : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

        const heroMouseX = mousePos.x - heroRect.left;
        const heroMouseY = mousePos.y - heroRect.top;

        // Smooth boundary-aware offsets to avoid snapping or jumping
        // Default: hover slightly to the right (+18px) and above (-22px) the pointer arrow
        let offsetX = 18;
        let offsetY = -22;

        // Smoothly shift to left if approaching right edge of hero
        if (heroRect.width > 0) {
          const rightDistance = heroRect.width - heroMouseX;
          if (rightDistance < 80) {
            const factor = Math.max(0, Math.min(1, (80 - rightDistance) / 60));
            offsetX = 18 - factor * 84; // smoothly slides from +18 to -66
          }
        }

        // Smoothly shift below if approaching top of hero
        if (heroMouseY < 60) {
          const factor = Math.max(0, Math.min(1, (60 - heroMouseY) / 50));
          offsetY = -22 + factor * 48; // smoothly slides from -22 to +26
        }

        let targetX = heroMouseX + offsetX;
        let targetY = heroMouseY + offsetY;

        // Clamp inside hero boundaries
        targetX = Math.max(16, Math.min(targetX, Math.max(16, heroRect.width - eyeWidth - 16)));
        targetY = Math.max(16, Math.min(targetY, Math.max(16, heroRect.height - eyeHeight - 16)));

        // Snap position on first entry or after being hidden so eyes don't slingshot across screen
        if (!isInitialized || currentOpacity < 0.05) {
          currentPos.x = targetX;
          currentPos.y = targetY;
          velocity.x = 0;
          velocity.y = 0;
          isInitialized = true;
        }

        // Semi-implicit Euler integration for 2nd order damped spring
        if (!prefersReducedMotion) {
          const forceX = -stiffness * (currentPos.x - targetX) - damping * velocity.x;
          const forceY = -stiffness * (currentPos.y - targetY) - damping * velocity.y;

          velocity.x += (forceX / mass) * dt;
          velocity.y += (forceY / mass) * dt;

          currentPos.x += velocity.x * dt;
          currentPos.y += velocity.y * dt;
        } else {
          currentPos.x = targetX;
          currentPos.y = targetY;
          velocity.x = 0;
          velocity.y = 0;
        }

        // Smooth opacity transition
        currentOpacity += (targetOpacity - currentOpacity) * (1 - Math.exp(-14 * dt));
        if (Math.abs(currentOpacity - targetOpacity) < 0.005) {
          currentOpacity = targetOpacity;
        }

        // Independent, agile pupil tracking:
        // Pupils calculate vector toward the actual cursor position relative to each eyeball center
        const eyeCenterX_L = currentPos.x + 11;
        const eyeCenterY_L = currentPos.y + 17.5;
        const eyeCenterX_R = currentPos.x + 36;
        const eyeCenterY_R = currentPos.y + 17.5;

        const dxL = heroMouseX - eyeCenterX_L;
        const dyL = heroMouseY - eyeCenterY_L;
        const distL = Math.hypot(dxL, dyL) || 1;

        const dxR = heroMouseX - eyeCenterX_R;
        const dyR = heroMouseY - eyeCenterY_R;
        const distR = Math.hypot(dxR, dyR) || 1;

        // Max pupil travel inside the capsule
        const maxPupilX = 4.8;
        const maxPupilY = 7.5;

        // Subtle dynamic intensity that scales with distance, giving pupils lively focus
        const intensityL = Math.min(distL / 50, 1);
        const targetPupilLX = (dxL / distL) * maxPupilX * intensityL;
        const targetPupilLY = (dyL / distL) * maxPupilY * intensityL;

        const intensityR = Math.min(distR / 50, 1);
        const targetPupilRX = (dxR / distR) * maxPupilX * intensityR;
        const targetPupilRY = (dyR / distR) * maxPupilY * intensityR;

        // Agile pupil smoothing (faster than eye pair, snappy & responsive)
        const pupilFactor = 1 - Math.exp(-26 * dt);
        currentPupilL.x += (targetPupilLX - currentPupilL.x) * pupilFactor;
        currentPupilL.y += (targetPupilLY - currentPupilL.y) * pupilFactor;
        currentPupilR.x += (targetPupilRX - currentPupilR.x) * pupilFactor;
        currentPupilR.y += (targetPupilRY - currentPupilR.y) * pupilFactor;

        // Apply hardware GPU transforms directly via translate3d
        if (containerRef.current) {
          containerRef.current.style.transform = `translate3d(${currentPos.x.toFixed(2)}px, ${currentPos.y.toFixed(2)}px, 0)`;
          containerRef.current.style.opacity = currentOpacity.toFixed(3);
          containerRef.current.style.visibility = currentOpacity <= 0.005 ? 'hidden' : 'visible';
        }

        if (leftPupilRef.current) {
          leftPupilRef.current.style.transform = `translate3d(${currentPupilL.x.toFixed(2)}px, ${currentPupilL.y.toFixed(2)}px, 0)`;
        }
        if (rightPupilRef.current) {
          rightPupilRef.current.style.transform = `translate3d(${currentPupilR.x.toFixed(2)}px, ${currentPupilR.y.toFixed(2)}px, 0)`;
        }

        // Sleep check: pause rAF loop when idle & hidden to save 100% idle CPU
        const isResting =
          !isHoveringHero &&
          currentOpacity <= 0.005 &&
          Math.hypot(velocity.x, velocity.y) < 0.2;

        if (!isResting) {
          animFrameId = requestAnimationFrame(animate);
        } else {
          animFrameId = null;
        }
      };

      const handlePointerMove = (e: PointerEvent | MouseEvent) => {
        // Ignore touch-based pointer events (e.g. taps on touchscreens) without locking out mouse
        if ('pointerType' in e && e.pointerType === 'touch') return;

        mousePos.x = e.clientX;
        mousePos.y = e.clientY;

        const heroEl = getHeroElement();
        if (heroEl) {
          const rect = heroEl.getBoundingClientRect();
          // Check if cursor is over the hero section
          const inHero =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;

          if (inHero) {
            isHoveringHero = true;
            targetOpacity = 1;
            if (containerRef.current) {
              containerRef.current.style.visibility = 'visible';
            }
            startAnimationLoop();
          } else {
            isHoveringHero = false;
            targetOpacity = 0;
            if (animFrameId !== null) {
              startAnimationLoop();
            }
          }
        }
      };

      const handlePointerLeave = () => {
        isHoveringHero = false;
        targetOpacity = 0;
        startAnimationLoop();
      };

      const handleScroll = () => {
        const heroEl = getHeroElement();
        if (heroEl) {
          const rect = heroEl.getBoundingClientRect();
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
            // Hero section is completely scrolled out of view
            isHoveringHero = false;
            targetOpacity = 0;
            startAnimationLoop();
          }
        }
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('mousemove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
        window.removeEventListener('scroll', handleScroll);
        mqMotion.removeEventListener('change', onMotionChange);
        if (blinkTimer) clearTimeout(blinkTimer);
        if (blinkResetTimer) clearTimeout(blinkResetTimer);
        if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      };
    }

    // ==========================================
    // Static / Contained Mode Implementation
    // ==========================================
    if (mode === 'static') {
      const handleStaticMouseMove = (e: MouseEvent) => {
        if (prefersReducedMotion || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.hypot(dx, dy) || 1;

        const maxPupilX = 4.8;
        const maxPupilY = 7.5;
        const intensity = Math.min(dist / 140, 1);

        const px = (dx / dist) * maxPupilX * intensity;
        const py = (dy / dist) * maxPupilY * intensity;

        if (leftPupilRef.current) {
          leftPupilRef.current.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
        }
        if (rightPupilRef.current) {
          rightPupilRef.current.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
        }
      };

      window.addEventListener('mousemove', handleStaticMouseMove, { passive: true });

      return () => {
        window.removeEventListener('mousemove', handleStaticMouseMove);
        mqMotion.removeEventListener('change', onMotionChange);
        if (blinkTimer) clearTimeout(blinkTimer);
        if (blinkResetTimer) clearTimeout(blinkResetTimer);
      };
    }
  }, [mode, heroId]);

  const isCursorMode = mode === 'cursor';

  return (
    <div
      ref={containerRef}
      className={`inline-flex items-center gap-[3px] select-none pointer-events-none ${
        isCursorMode ? 'absolute top-0 left-0 z-30 opacity-0 will-change-transform' : ''
      } ${className}`}
      aria-hidden="true"
      style={isCursorMode ? { transformOrigin: 'center center' } : undefined}
    >
      {/* Left Eyeball */}
      <div
        ref={leftEyeballRef}
        className="relative bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0"
        style={{
          width: '22px',
          height: '35px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
          transformOrigin: 'center center',
          transition: 'transform 120ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div
          ref={leftPupilRef}
          className="rounded-full bg-black relative shrink-0 will-change-transform flex items-start justify-end"
          style={{
            width: '11.5px',
            height: '17.5px',
          }}
        >
          {/* Pupil Glint Highlight */}
          <div
            className="w-[2.5px] h-[2.5px] bg-white rounded-full mr-[2px] mt-[2.5px] opacity-95 shrink-0"
            style={{ boxShadow: '0 0 1px rgba(255,255,255,0.8)' }}
          />
        </div>
      </div>

      {/* Right Eyeball */}
      <div
        ref={rightEyeballRef}
        className="relative bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0"
        style={{
          width: '22px',
          height: '35px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
          transformOrigin: 'center center',
          transition: 'transform 120ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div
          ref={rightPupilRef}
          className="rounded-full bg-black relative shrink-0 will-change-transform flex items-start justify-end"
          style={{
            width: '11.5px',
            height: '17.5px',
          }}
        >
          {/* Pupil Glint Highlight */}
          <div
            className="w-[2.5px] h-[2.5px] bg-white rounded-full mr-[2px] mt-[2.5px] opacity-95 shrink-0"
            style={{ boxShadow: '0 0 1px rgba(255,255,255,0.8)' }}
          />
        </div>
      </div>
    </div>
  );
}
