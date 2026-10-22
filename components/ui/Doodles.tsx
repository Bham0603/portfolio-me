import React from 'react';

// Pushpin SVG with 3D red pin head and drop shadow
export function Pushpin({ className = 'w-6 h-6', color = '#ef4444' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id={`pin-shadow-${color.replace('#', '')}`} x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="rgba(0,0,0,0.35)" />
        </filter>
        <radialGradient id={`pin-grad-${color.replace('#', '')}`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="40%" stopColor={color} />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="11" r="7" fill={`url(#pin-grad-${color.replace('#', '')})`} filter={`url(#pin-shadow-${color.replace('#', '')})`} />
      <circle cx="10" cy="9" r="2.5" fill="#ffffff" fillOpacity="0.6" />
    </svg>
  );
}

// Paperclip SVG in various colors (purple, pink, yellow, blue, lime)
export function Paperclip({ className = 'w-5 h-8', color = '#8b5cf6' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 16 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M 8 2 C 11.5 2 14 4.5 14 8 L 14 23 C 14 27.5 10.5 30 7 30 C 3.5 30 2 27.5 2 23 L 2 9 C 2 6.5 3.5 4.5 6 4.5 C 8.5 4.5 10 6.5 10 9 L 10 22 C 10 23.5 9 24.5 8 24.5 C 7 24.5 6 23.5 6 22 L 6 9"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Hand-drawn doodle: Lime Double Bowl / Half-oval shape
export function DoodleLimeBowls({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M 15 35 C 18 10, 85 12, 100 35 C 105 45, 95 65, 55 65 C 20 65, 12 45, 15 35 Z"
        stroke="#84cc16"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 35 62 C 38 75, 45 100, 75 100 C 95 100, 102 85, 105 62"
        stroke="#84cc16"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Hand-drawn doodle: Blue Cloud
export function DoodleCloud({ className = 'w-16 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 65" fill="#64748b" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M 22 55 C 10 55, 5 45, 10 35 C 5 22, 20 12, 32 20 C 40 5, 68 5, 78 20 C 92 18, 98 32, 92 42 C 98 52, 88 55, 78 55 Z"
        fill="#475569"
        fillOpacity="0.8"
      />
    </svg>
  );
}

// Hand-drawn doodle: Fountain Pen Nib
export function DoodlePenNib({ className = 'w-8 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 60" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M 20 2 L 34 22 L 28 58 L 12 58 L 6 22 Z"
        stroke="#1e293b"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="30" r="3" fill="#1e293b" />
      <path d="M 20 33 L 20 58" stroke="#1e293b" strokeWidth="2.5" />
    </svg>
  );
}

// Hand-drawn doodle: Yellow Zigzag Scribble
export function DoodleScribble({ className = 'w-20 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M 2 12 Q 10 2, 18 12 T 34 12 T 50 12 T 66 12 T 82 12 T 98 12 T 114 12"
        stroke="#eab308"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Hand-drawn doodle: Blue Scribble
export function DoodleBlueScribble({ className = 'w-16 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M 2 14 C 10 6, 18 20, 26 12 C 34 4, 42 18, 50 10 C 58 2, 66 18, 74 12 C 82 6, 90 16, 98 12"
        stroke="#3b82f6"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Pastel geometric sprinkles
export function DoodlePastelSprinkles({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <div className={`relative ${className} pointer-events-none select-none`}>
      <div className="absolute top-0 left-0 w-3.5 h-3.5 bg-[#86efac] rotate-12 rounded-sm shadow-sm" />
      <div className="absolute top-4 left-6 w-5 h-2.5 bg-[#f472b6] -rotate-45 rounded-sm" />
      <div className="absolute top-8 left-2 w-3 h-3 bg-[#60a5fa] rotate-45 rounded-xs" />
    </div>
  );
}

// Doodled Cursor Arrow on corkboard/paper
export function DoodleCursorArrow({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="#3b82f6" stroke="#1e293b" strokeWidth="1.5" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M 4 2 L 4 20 L 9 15 L 14 22 L 17 20 L 12 13 L 18 13 Z" strokeLinejoin="round" />
    </svg>
  );
}

// GitHub Icon SVG
export function GithubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

// LinkedIn Icon SVG
export function LinkedinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
