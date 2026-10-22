'use client';

import React, { useState } from 'react';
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

export function FloatingDock() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
        aria-label="Floating Quick Navigation"
        className="glass-dock flex items-center gap-2.5 md:gap-3.5 px-3 py-2 md:px-4 md:py-2.5 rounded-2xl md:rounded-3xl shadow-2xl transition-all duration-300"
      >
        {dockItems.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const isNeighbor =
            hoveredIndex !== null && Math.abs(hoveredIndex - index) === 1;

          // macOS magnification scaling
          const scale = isHovered ? 1.25 : isNeighbor ? 1.1 : 1.0;
          const translateY = isHovered ? -6 : isNeighbor ? -3 : 0;

          return (
            <div
              key={item.id}
              className="relative flex flex-col items-center group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Tooltip */}
              <div
                className={`absolute -top-10 px-2.5 py-1 rounded-md bg-slate-900/90 text-white text-[11px] font-medium tracking-tight whitespace-nowrap shadow-md pointer-events-none transition-all duration-150 ${
                  isHovered
                    ? 'opacity-100 -translate-y-1'
                    : 'opacity-0 translate-y-1 pointer-events-none'
                }`}
              >
                {item.name}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900/90" />
              </div>

              {/* Dock Icon Button */}
              <a
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="relative block rounded-xl md:rounded-2xl overflow-hidden focus:outline-hidden focus:ring-2 focus:ring-[#84cc16] transition-transform duration-200 ease-out will-change-transform"
                style={{
                  transform: `translate3d(0px, ${translateY}px, 0px) scale(${scale})`,
                }}
                aria-label={`Jump to ${item.name}`}
              >
                <div className="w-10 h-10 md:w-12 md:h-12 relative rounded-xl md:rounded-2xl overflow-hidden shadow-xs border border-white/50 bg-white/30 backdrop-blur-xs">
                  <Image
                    src={item.iconSrc}
                    alt={item.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover transition-transform duration-200"
                    priority
                  />
                  {/* Notification badge if present */}
                  {item.badge && (
                    <span className="absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-1 bg-red-500 text-white font-bold text-[9px] rounded-full flex items-center justify-center border-1.5 border-white shadow-xs">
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
