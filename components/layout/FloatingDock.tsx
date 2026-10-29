'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface DockItem {
  id: string;
  name: string;
  href: string;
  iconSrc: string;
  badge?: string;
}

const dockItems: DockItem[] = [
  {
    id: 'about',
    name: 'About Me',
    href: '#about',
    iconSrc: '/images/dock-user.png',
  },
  {
    id: 'projects',
    name: 'Projects',
    href: '#project',
    iconSrc: '/images/dock-camera.png',
  },
  {
    id: 'services',
    name: 'What I Build',
    href: '#services',
    iconSrc: '/images/dock-star.png',
  },
  {
    id: 'contact',
    name: 'Get in Touch',
    href: '#footer',
    iconSrc: '/images/dock-messages.png',
    badge: '1',
  },
];

// Continuous macOS-style magnification.
//
// The previous version scaled icons from React hover state with CSS
// `transition-transform`. Every time the pointer crossed an icon boundary the
// old icon snapped down, the neighbour snapped up and the two tooltips
// cross-faded, which reads as jitter. Here each icon's scale is a smooth
// function of the pointer's distance from its centre, driven by one rAF loop,
// so there are no discrete hover states and no transition restarts.
const MAX_GROWTH = 0.21; // 52px icon -> ~63px at the very centre
const MAX_LIFT = 3.2; // px the hovered icon rises, keeps it inside the glass panel
const INFLUENCE_RADIUS = 116; // px of pointer travel that affects one icon
const HOVER_RADIUS = 34; // ~half icon + half gap; where the tooltip shows
const SMOOTHING = 26; // 1/s; higher = snappier, lower = floatier
const SETTLE_EPSILON = 0.0005;

export function FloatingDock() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const iconRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const nav = navRef.current;
    const icons = iconRefs.current;
    if (!nav) return;

    const centers = dockItems.map(() => 0);
    const scales = dockItems.map(() => 1);
    const lifts = dockItems.map(() => 0);

    let navLeft = 0;
    let pointerX: number | null = null;
    let hovered: number | null = null;
    let rafId: number | null = null;
    let lastTime = 0;

    const measure = () => {
      const navRect = nav.getBoundingClientRect();
      navLeft = navRect.left;

      icons.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        centers[index] = rect.left + rect.width / 2 - navRect.left;
      });
    };

    const applyTransforms = () => {
      icons.forEach((el, index) => {
        if (!el) return;
        el.style.transform = `translate3d(0, ${lifts[index].toFixed(2)}px, 0) scale(${scales[index].toFixed(4)})`;
      });
    };

    const setHovered = (next: number | null) => {
      if (next === hovered) return;
      hovered = next;
      setHoveredIndex(next);
    };

    const tick = (now: number) => {
      rafId = null;

      // rAF timestamps can be slightly older than the performance.now() that
      // kicked the loop off, so clamp dt to a positive range. A negative dt
      // makes the exponential smoothing overshoot in the wrong direction.
      const dt =
        lastTime > 0 ? Math.min(Math.max((now - lastTime) / 1000, 1 / 240), 1 / 15) : 1 / 60;
      lastTime = now;

      // Frame-rate independent exponential smoothing; no overshoot, no bounce.
      const easing = 1 - Math.exp(-SMOOTHING * dt);
      let stillMoving = false;

      for (let index = 0; index < dockItems.length; index += 1) {
        let targetScale = 1;
        let targetLift = 0;

        if (pointerX !== null) {
          const distance = Math.abs(pointerX - centers[index]);
          const falloff = Math.max(0, 1 - distance / INFLUENCE_RADIUS);
          const influence = falloff * falloff * (3 - 2 * falloff); // smoothstep

          targetScale = 1 + MAX_GROWTH * influence;
          targetLift = -MAX_LIFT * influence;
        }

        const nextScale = scales[index] + (targetScale - scales[index]) * easing;
        const nextLift = lifts[index] + (targetLift - lifts[index]) * easing;

        scales[index] = nextScale;
        lifts[index] = nextLift;

        if (
          Math.abs(nextScale - targetScale) > SETTLE_EPSILON ||
          Math.abs(nextLift - targetLift) > 0.02
        ) {
          stillMoving = true;
        }
      }

      applyTransforms();

      if (pointerX !== null || stillMoving) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      // At rest: land exactly on identity and stop burning frames.
      for (let index = 0; index < dockItems.length; index += 1) {
        scales[index] = 1;
        lifts[index] = 0;
      }
      applyTransforms();
      lastTime = 0;
    };

    const start = () => {
      if (rafId !== null) return;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    const handlePointer = (event: PointerEvent) => {
      // Magnification is a hover affordance; touch taps shouldn't leave icons
      // enlarged behind the finger.
      if (event.pointerType === 'touch') return;

      pointerX = event.clientX - navLeft;

      let nextHovered: number | null = null;
      let closest = HOVER_RADIUS;

      for (let index = 0; index < centers.length; index += 1) {
        const distance = Math.abs(pointerX - centers[index]);
        if (distance <= closest) {
          closest = distance;
          nextHovered = index;
        }
      }

      setHovered(nextHovered);
      start();
    };

    const handlePointerLeave = () => {
      pointerX = null;
      setHovered(null);
      start();
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(nav);
    window.addEventListener('resize', measure);

    nav.addEventListener('pointerenter', handlePointer, { passive: true });
    nav.addEventListener('pointermove', handlePointer, { passive: true });
    nav.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      nav.removeEventListener('pointerenter', handlePointer);
      nav.removeEventListener('pointermove', handlePointer);
      nav.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
      icons.forEach((el) => {
        if (el) el.style.transform = '';
      });
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <nav
        ref={navRef}
        aria-label="Floating Quick Navigation"
        className="glass-dock flex items-center gap-3 md:gap-4 px-3.5 py-2.5 md:px-5 md:py-3 rounded-2xl md:rounded-[28px]"
        style={{
          backdropFilter: 'blur(26px) saturate(150%)',
          WebkitBackdropFilter: 'blur(26px) saturate(150%)',
        }}
      >
        {dockItems.map((item, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <div key={item.id} className="relative flex flex-col items-center group">
              {/* Tooltip - the outgoing one hides instantly so two bubbles are never visible at once */}
              <div
                aria-hidden="true"
                className={`absolute -top-10 px-2.5 py-1 rounded-md bg-slate-900/90 text-white text-[11px] font-medium tracking-tight whitespace-nowrap shadow-md pointer-events-none transition-all ${
                  isHovered
                    ? 'opacity-100 -translate-y-1 duration-150'
                    : 'opacity-0 translate-y-1 duration-0'
                }`}
              >
                {item.name}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900/90" />
              </div>

              {/* Dock Icon Button */}
              <a
                ref={(el) => {
                  iconRefs.current[index] = el;
                }}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="relative block rounded-xl md:rounded-[18px] overflow-hidden focus:outline-hidden focus:ring-2 focus:ring-[#84cc16] will-change-transform"
                aria-label={`Jump to ${item.name}`}
              >
                <div className="w-11 h-11 md:w-[52px] md:h-[52px] relative rounded-xl md:rounded-[18px] overflow-hidden shadow-xs border border-white/60 bg-white/60">
                  <Image
                    src={item.iconSrc}
                    alt={item.name}
                    width={52}
                    height={52}
                    className="w-full h-full object-cover"
                    priority
                  />
                  {/* Notification badge if present */}
                  {item.badge && (
                    <span className="absolute top-0.5 right-0.5 min-w-4 h-4 px-1 bg-red-500 text-white font-bold text-[9px] rounded-full flex items-center justify-center border-1.5 border-white shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </div>
              </a>
            </div>
          );
        })}
      </nav>
    </div>
  );
}


