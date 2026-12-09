import React from 'react';

// Piezas decorativas de Navidad. Todas son aria-hidden y no capturan clicks.

export function SantaHat({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 52" className={`pointer-events-none ${className}`}>
      <path d="M6 40 C10 18 26 4 44 6 C52 7 58 14 60 24 C54 20 48 20 46 26 L52 40 Z" fill="#d42a3c" />
      <path d="M46 26 C48 20 54 20 60 24 C58 18 54 12 48 10 C50 16 48 22 46 26 Z" fill="#a51c2c" />
      <rect x="2" y="36" width="54" height="12" rx="6" fill="#fdfaf3" />
      <circle cx="58" cy="28" r="6" fill="#fdfaf3" />
    </svg>
  );
}

export function Holly({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 32" className={`pointer-events-none ${className}`}>
      <path d="M22 18 C16 8 6 8 2 12 C6 13 7 16 5 18 C9 18 10 21 9 24 C14 21 19 22 22 18 Z" fill="#2fa36b" />
      <path d="M26 18 C32 8 42 8 46 12 C42 13 41 16 43 18 C39 18 38 21 39 24 C34 21 29 22 26 18 Z" fill="#23844f" />
      <circle cx="20" cy="20" r="4" fill="#e23b4a" />
      <circle cx="28" cy="20" r="4" fill="#d42a3c" />
      <circle cx="24" cy="14" r="4" fill="#e23b4a" />
      <circle cx="22.8" cy="12.8" r="1.2" fill="#fff" opacity="0.6" />
    </svg>
  );
}

// Bolas de árbol colgando de hilos de distinto largo (borde derecho del hero).
const BAUBLES = [
  { left: '6%', len: 70, size: 46, color: '#d42a3c', delay: 0 },
  { left: '26%', len: 130, size: 62, color: '#e8b64c', delay: 0.8 },
  { left: '48%', len: 40, size: 38, color: '#2fa36b', delay: 1.6 },
  { left: '68%', len: 105, size: 54, color: '#d42a3c', delay: 0.4 },
  { left: '88%', len: 55, size: 42, color: '#e8b64c', delay: 1.2 },
];

export function HangingBaubles({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute top-0 ${className}`}>
      {BAUBLES.map((b, i) => (
        <div
          key={i}
          className="xmas-swing absolute top-0 flex flex-col items-center"
          style={{ left: b.left, animationDelay: `${b.delay}s` }}
        >
          <span className="block w-px bg-[#e8b64c]/60" style={{ height: b.len }} />
          <svg width={b.size} height={b.size * 1.15} viewBox="0 0 40 46">
            <rect x="15" y="0" width="10" height="7" rx="1.5" fill="#c9a24a" />
            <circle cx="20" cy="26" r="19" fill={b.color} />
            <path d="M3 24 Q20 32 37 24" stroke="#fff" strokeOpacity="0.35" strokeWidth="2.5" fill="none" />
            <path d="M5 31 Q20 38 35 31" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
            <ellipse cx="13" cy="18" rx="4" ry="6" fill="#fff" opacity="0.4" transform="rotate(30 13 18)" />
          </svg>
        </div>
      ))}
    </div>
  );
}

// Nieve liviana cayendo sobre el hero.
const FLAKES = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + ((i * 7) % 4),
  duration: 7 + ((i * 13) % 8),
  delay: -((i * 1.7) % 12),
  drift: ((i % 5) - 2) * 12,
}));

export function Snowfall() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="xmas-flake absolute -top-2 rounded-full bg-white"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: 0.25 + (f.size - 2) * 0.15,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
