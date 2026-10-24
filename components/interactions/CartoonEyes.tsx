'use client';

import React, { useEffect, useRef } from 'react';

interface CartoonEyesProps {
  className?: string;
  mode?: 'cursor' | 'static';
  heroId?: string;
}

// Rendered footprint of the eye pair (two 22px capsules + a 3px gap).
const EYE_WIDTH = 47;
const EYE_HEIGHT = 35;
const EDGE_MARGIN = 16;

// A fixed simulation step keeps the spring feel identical on 60Hz, 120Hz and 144Hz
// displays. Variable-step Euler integration changes the damping as the frame rate
// changes, which makes the same code feel snappy on one monitor and mushy on another.
const PHYSICS_STEP = 1 / 240;
const MAX_FRAME_TIME = 1 / 15;

// Tuned for a soft, buttery glide with a whisper of arrival overshoot.
const SPRING = { mass: 1, stiffness: 220, damping: 26 };
// Visitors who ask for reduced motion still get a smooth, user-driven glide, but
// with a calm, critically-damped spring (no bounce, and never a hard snap).
const CALM_SPRING = { mass: 1, stiffness: 200, damping: 28 };

// On touch screens the eyes appear at the finger, follow a drag, and fade out
// shortly after the finger lifts.
const TOUCH_FADE_MS = 600;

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
    const container = containerRef.current;
    if (!container) return;

    const leftEyeballEl = leftEyeballRef.current;
    const rightEyeballEl = rightEyeballRef.current;

    // Reduced motion changes HOW the eyes move, never WHETHER they move. The
    // previous implementation teleported the eyes on every pointer event for
    // reduced-motion users, which looks like a static sticker glued to the cursor.
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mqMotion.matches;
    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
    };
    mqMotion.addEventListener('change', onMotionChange);

    // ---------------------------------------------------------------
    // Natural blinking (kept on for everyone: it is 120ms of 0.08 scale)
    // ---------------------------------------------------------------
    let blinkTimer: ReturnType<typeof setTimeout> | null = null;
    let blinkResetTimer: ReturnType<typeof setTimeout> | null = null;

    const scheduleBlink = () => {
      blinkTimer = setTimeout(() => {
        if (leftEyeballEl) leftEyeballEl.style.transform = 'scaleY(0.08)';
        if (rightEyeballEl) rightEyeballEl.style.transform = 'scaleY(0.08)';

        blinkResetTimer = setTimeout(() => {
          if (leftEyeballEl) leftEyeballEl.style.transform = 'scaleY(1)';
          if (rightEyeballEl) rightEyeballEl.style.transform = 'scaleY(1)';
          scheduleBlink();
        }, 125);
      }, 3200 + Math.random() * 3800);
    };
    scheduleBlink();

    let dispose = () => {};

    // ===============================================================
    // Cursor-follower mode
    // ===============================================================
    if (mode === 'cursor') {
      const pointer = { x: -100, y: -100 };
      const position = { x: 0, y: 0 };
      const velocity = { x: 0, y: 0 };
      const pupilL = { x: 0, y: 0 };
      const pupilR = { x: 0, y: 0 };

      let opacity = 0;
      let pointerInside = false;
      let inputMode: 'mouse' | 'touch' = 'mouse';
      let touchDown = false;
      let touchFadeAt = 0;
      let initialized = false;
      let rafId: number | null = null;
      let lastFrameTime = performance.now();
      let accumulator = 0;

      let heroEl: HTMLElement | null = document.getElementById(heroId);
      const getHero = () => heroEl ?? (heroEl = document.getElementById(heroId));

      const wake = () => {
        if (rafId !== null) return;
        // Reset the clock so a long idle period cannot produce a huge first step.
        lastFrameTime = performance.now();
        accumulator = 0;
        rafId = requestAnimationFrame(animate);
      };

      const setPointer = (clientX: number, clientY: number, isTouch: boolean) => {
        pointer.x = clientX;
        pointer.y = clientY;

        const hero = getHero();
        if (!hero) return;

        const rect = hero.getBoundingClientRect();
        const inside =
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom;

        if (isTouch) {
          if (!inside) return;
          inputMode = 'touch';
          touchDown = true;
          touchFadeAt = 0;
          pointerInside = true;
        } else {
          inputMode = 'mouse';
          pointerInside = inside;
        }

        if (inside) {
          // Paint immediately; the first animation frame snaps into place before
          // the opacity fade makes anything visible, so there is no corner flash.
          container.style.visibility = 'visible';
          wake();
        } else if (opacity > 0.005) {
          wake();
        }
      };

      const animate = (now: number) => {
        const rawDt = (now - lastFrameTime) / 1000;
        lastFrameTime = now;
        const dt = Number.isFinite(rawDt) && rawDt > 0 ? Math.min(rawDt, MAX_FRAME_TIME) : PHYSICS_STEP;

        const hero = getHero();
        const heroRect = hero
          ? hero.getBoundingClientRect()
          : {
              left: 0,
              top: 0,
              right: window.innerWidth,
              bottom: window.innerHeight,
              width: window.innerWidth,
              height: window.innerHeight,
            };

        // Touch is visible while the finger is down, plus a short tail afterwards.
        if (inputMode === 'touch') {
          pointerInside = touchDown || now < touchFadeAt;
        }

        // Scrolling can hide the hero; the eyes follow it out of view.
        if (heroRect.bottom <= 0 || heroRect.top >= window.innerHeight) {
          pointerInside = false;
        }

        const pointerX = pointer.x - heroRect.left;
        const pointerY = pointer.y - heroRect.top;

        // Sit just above/right of the pointer tip so the arrow is never covered,
        // then slide to the other side near the hero's top and right edges.
        let offsetX = 18;
        let offsetY = -22;

        if (heroRect.width > 0) {
          const rightDistance = heroRect.width - pointerX;
          if (rightDistance < 80) {
            const factor = Math.max(0, Math.min(1, (80 - rightDistance) / 60));
            offsetX = 18 - factor * 84;
          }
        }

        if (pointerY < 60) {
          const factor = Math.max(0, Math.min(1, (60 - pointerY) / 50));
          offsetY = -22 + factor * 48;
        }

        let targetX = pointerX + offsetX;
        let targetY = pointerY + offsetY;

        targetX = Math.max(
          EDGE_MARGIN,
          Math.min(targetX, Math.max(EDGE_MARGIN, heroRect.width - EYE_WIDTH - EDGE_MARGIN)),
        );
        targetY = Math.max(
          EDGE_MARGIN,
          Math.min(targetY, Math.max(EDGE_MARGIN, heroRect.height - EYE_HEIGHT - EDGE_MARGIN)),
        );

        // Snap on first reveal / after fading out so the eyes never fly across
        // the screen from a stale position.
        if (!initialized || opacity < 0.05) {
          position.x = targetX;
          position.y = targetY;
          velocity.x = 0;
          velocity.y = 0;
          initialized = true;
        }

        // Fixed-step semi-implicit Euler integration of a damped spring.
        const spring = prefersReducedMotion ? CALM_SPRING : SPRING;
        accumulator += dt;
        let steps = 0;

        while (accumulator >= PHYSICS_STEP && steps < 16) {
          const forceX = -spring.stiffness * (position.x - targetX) - spring.damping * velocity.x;
          const forceY = -spring.stiffness * (position.y - targetY) - spring.damping * velocity.y;

          velocity.x += (forceX / spring.mass) * PHYSICS_STEP;
          velocity.y += (forceY / spring.mass) * PHYSICS_STEP;

          position.x += velocity.x * PHYSICS_STEP;
          position.y += velocity.y * PHYSICS_STEP;

          accumulator -= PHYSICS_STEP;
          steps += 1;
        }

        if (steps >= 16) accumulator = 0;

        // Mouse: visible while hovering the hero. Touch: visible while pressed.
        const targetOpacity = pointerInside ? 1 : 0;

        opacity += (targetOpacity - opacity) * (1 - Math.exp(-14 * dt));
        if (Math.abs(opacity - targetOpacity) < 0.005) opacity = targetOpacity;

        // Pupils look at the real pointer position relative to each eyeball centre.
        const eyeCenterX_L = position.x + 11;
        const eyeCenterY_L = position.y + 17.5;
        const eyeCenterX_R = position.x + 36;
        const eyeCenterY_R = position.y + 17.5;

        const dxL = pointerX - eyeCenterX_L;
        const dyL = pointerY - eyeCenterY_L;
        const distL = Math.hypot(dxL, dyL) || 1;

        const dxR = pointerX - eyeCenterX_R;
        const dyR = pointerY - eyeCenterY_R;
        const distR = Math.hypot(dxR, dyR) || 1;

        const maxPupilX = 4.8;
        const maxPupilY = 7.5;

        const intensityL = Math.min(distL / 50, 1);
        const targetPupilLX = (dxL / distL) * maxPupilX * intensityL;
        const targetPupilLY = (dyL / distL) * maxPupilY * intensityL;

        const intensityR = Math.min(distR / 50, 1);
        const targetPupilRX = (dxR / distR) * maxPupilX * intensityR;
        const targetPupilRY = (dyR / distR) * maxPupilY * intensityR;

        const pupilFactor = 1 - Math.exp(-26 * dt);
        pupilL.x += (targetPupilLX - pupilL.x) * pupilFactor;
        pupilL.y += (targetPupilLY - pupilL.y) * pupilFactor;
        pupilR.x += (targetPupilRX - pupilR.x) * pupilFactor;
        pupilR.y += (targetPupilRY - pupilR.y) * pupilFactor;

        container.style.transform = `translate3d(${position.x.toFixed(2)}px, ${position.y.toFixed(2)}px, 0)`;
        container.style.opacity = opacity.toFixed(3);
        container.style.visibility = opacity <= 0.005 ? 'hidden' : 'visible';

        if (leftPupilRef.current) {
          leftPupilRef.current.style.transform = `translate3d(${pupilL.x.toFixed(2)}px, ${pupilL.y.toFixed(2)}px, 0)`;
        }
        if (rightPupilRef.current) {
          rightPupilRef.current.style.transform = `translate3d(${pupilR.x.toFixed(2)}px, ${pupilR.y.toFixed(2)}px, 0)`;
        }

        // Sleep when invisible, settled and untargeted so an idle page does no work.
        const isResting =
          targetOpacity === 0 &&
          opacity <= 0.005 &&
          Math.hypot(velocity.x, velocity.y) < 0.5;

        if (isResting) {
          opacity = 0;
          rafId = null;
          return;
        }

        rafId = requestAnimationFrame(animate);
      };

      const onPointerMove = (event: PointerEvent) => {
        setPointer(event.clientX, event.clientY, event.pointerType === 'touch');
      };

      const onMouseMove = (event: MouseEvent) => {
        setPointer(event.clientX, event.clientY, false);
      };

      const onPointerDown = (event: PointerEvent) => {
        // Show the eyes where a finger first lands, then let them follow the drag.
        if (event.pointerType === 'touch') {
          setPointer(event.clientX, event.clientY, true);
        }
      };

      const onPointerUp = (event: PointerEvent) => {
        if (event.pointerType !== 'touch' || inputMode !== 'touch') return;
        // Let the eyes linger briefly where the finger lifted, then fade.
        touchDown = false;
        touchFadeAt = performance.now() + TOUCH_FADE_MS;
      };

      const onDocumentLeave = () => {
        pointerInside = false;
        if (opacity > 0.005) wake();
      };

      const onVisibilityChange = () => {
        if (document.hidden) return;
        lastFrameTime = performance.now();
        accumulator = 0;
        if (pointerInside || opacity > 0.005) wake();
      };

      const supportsPointer = typeof window.PointerEvent !== 'undefined';

      if (supportsPointer) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerdown', onPointerDown, { passive: true });
        window.addEventListener('pointerup', onPointerUp, { passive: true });
        window.addEventListener('pointercancel', onPointerUp, { passive: true });
      } else {
        window.addEventListener('mousemove', onMouseMove, { passive: true });
      }
      document.addEventListener('mouseleave', onDocumentLeave, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);

      dispose = () => {
        if (supportsPointer) {
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('pointercancel', onPointerUp);
        } else {
          window.removeEventListener('mousemove', onMouseMove);
        }
        document.removeEventListener('mouseleave', onDocumentLeave);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      };
    }

    // ===============================================================
    // Static / contained mode (pupils only)
    // ===============================================================
    if (mode === 'static') {
      const lookAt = (clientX: number, clientY: number) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const dist = Math.hypot(dx, dy) || 1;
        const intensity = Math.min(dist / 140, 1);

        const px = (dx / dist) * 4.8 * intensity;
        const py = (dy / dist) * 7.5 * intensity;

        if (leftPupilRef.current) {
          leftPupilRef.current.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
        }
        if (rightPupilRef.current) {
          rightPupilRef.current.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
        }
      };

      const onStaticPointerMove = (event: PointerEvent) => {
        lookAt(event.clientX, event.clientY);
      };

      const onStaticMouseMove = (event: MouseEvent) => {
        lookAt(event.clientX, event.clientY);
      };

      const supportsPointer = typeof window.PointerEvent !== 'undefined';

      if (supportsPointer) {
        window.addEventListener('pointermove', onStaticPointerMove, { passive: true });
      } else {
        window.addEventListener('mousemove', onStaticMouseMove, { passive: true });
      }

      dispose = () => {
        if (supportsPointer) {
          window.removeEventListener('pointermove', onStaticPointerMove);
        } else {
          window.removeEventListener('mousemove', onStaticMouseMove);
        }
      };
    }

    return () => {
      dispose();
      mqMotion.removeEventListener('change', onMotionChange);
      if (blinkTimer) clearTimeout(blinkTimer);
      if (blinkResetTimer) clearTimeout(blinkResetTimer);
      if (leftEyeballEl) leftEyeballEl.style.transform = 'scaleY(1)';
      if (rightEyeballEl) rightEyeballEl.style.transform = 'scaleY(1)';
    };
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

