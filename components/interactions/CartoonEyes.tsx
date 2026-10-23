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
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mq.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    mq.addEventListener('change', onMotionChange);

    // Touch device detection
    let isTouch = false;
    const onTouchStart = () => {
      isTouch = true;
      if (containerRef.current && mode === 'cursor') {
        containerRef.current.style.display = 'none';
      }
    };
    window.addEventListener('touchstart', onTouchStart, { once: true, passive: true });

    // Blink schedule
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

      // Spring parameters: tuned for buttery glide with responsive inertia
      const stiffness = 180;
      const damping = 22;
      const mass = 0.35;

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
        // Clamp dt between 0.001s and 0.033s to prevent physics instability on frame drops/tab backgrounding
        const dt = Math.min(Math.max(rawDt, 0.001), 0.033);

        const heroEl = getHeroElement();
        const heroRect = heroEl
          ? heroEl.getBoundingClientRect()
          : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

        const heroMouseX = mousePos.x - heroRect.left;
        const heroMouseY = mousePos.y - heroRect.top;

        // Base offset: cursor arrow points up-left, so placing eyes slightly right (+16px) and above (-24px)
        // ensures the pointer tip is never obscured.
        let offsetX = 16;
        let offsetY = -24;

        // Dynamic boundary awareness:
        // When approaching the top of hero, smoothly shift eyes below cursor so they never clip
        if (heroMouseY < 55) {
          offsetY = 24;
        }
        // When approaching right edge of hero, smoothly shift eyes to the left of cursor
        if (heroMouseX > heroRect.width - 70) {
          offsetX = -64;
        }

        let targetX = heroMouseX + offsetX;
        let targetY = heroMouseY + offsetY;

        // Clamp inside hero section boundaries
        const eyeWidth = 47;
        const eyeHeight = 35;
        targetX = Math.max(12, Math.min(targetX, heroRect.width - eyeWidth - 12));
        targetY = Math.max(12, Math.min(targetY, heroRect.height - eyeHeight - 12));

        if (!isInitialized) {
          currentPos.x = targetX;
          currentPos.y = targetY;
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

        // Independent Pupil Tracking:
        // Pupils look towards the actual cursor point relative to each eyeball's center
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

        // Max pupil travel within the capsule (elliptical clamp)
        const maxPupilX = 4.4;
        const maxPupilY = 7.0;

        const intensityL = Math.min(distL / 60, 1);
        const targetPupilLX = (dxL / distL) * maxPupilX * intensityL;
        const targetPupilLY = (dyL / distL) * maxPupilY * intensityL;

        const intensityR = Math.min(distR / 60, 1);
        const targetPupilRX = (dxR / distR) * maxPupilX * intensityR;
        const targetPupilRY = (dyR / distR) * maxPupilY * intensityR;

        // Agile pupil smoothing (faster than the eye body, silky and responsive)
        const pupilFactor = 1 - Math.exp(-24 * dt);
        currentPupilL.x += (targetPupilLX - currentPupilL.x) * pupilFactor;
        currentPupilL.y += (targetPupilLY - currentPupilL.y) * pupilFactor;
        currentPupilR.x += (targetPupilRX - currentPupilR.x) * pupilFactor;
        currentPupilR.y += (targetPupilRY - currentPupilR.y) * pupilFactor;

        // Apply GPU-accelerated hardware transforms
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

      const handlePointerMove = (e: MouseEvent) => {
        if (isTouch) return;

        mousePos.x = e.clientX;
        mousePos.y = e.clientY;

        const heroEl = getHeroElement();
        if (heroEl) {
          const rect = heroEl.getBoundingClientRect();
          const inHero =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;

          if (inHero) {
            isHoveringHero = true;
            targetOpacity = 1;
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
            // Hero completely scrolled out of view
            isHoveringHero = false;
            targetOpacity = 0;
            startAnimationLoop();
          }
        }
      };

      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });

      return () => {
        window.removeEventListener('mousemove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('touchstart', onTouchStart);
        mq.removeEventListener('change', onMotionChange);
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
        if (isTouch || prefersReducedMotion || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.hypot(dx, dy) || 1;

        const maxPupilX = 4.4;
        const maxPupilY = 7.0;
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
        window.removeEventListener('touchstart', onTouchStart);
        mq.removeEventListener('change', onMotionChange);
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
